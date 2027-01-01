import { useMemo, useState } from 'react';
import { Fingerprint, ShieldCheck, FileJson, FileCode2, Upload, KeyRound } from 'lucide-react';
import { getFileReport, isSha256, sha256, uploadFile, type VtApiError, type VtEnvelope } from './vt';
import { downloadHtml, downloadJson } from './export';

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}

function isNotFound(error: unknown): error is VtApiError {
  return error instanceof Error && 'status' in error &&
    (error as VtApiError).status === 404;
}

export default function App() {
  const [apiKey, setApiKey] = useState('');
  const [hash, setHash] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [report, setReport] = useState<VtEnvelope | null>(null);
  const [status, setStatus] = useState('Listo para analizar');
  const [busy, setBusy] = useState(false);
  const validHash = useMemo(() => isSha256(hash), [hash]);

  async function runLookup() {
    if (!apiKey.trim()) {
      setStatus('Introduce tu API Key.');
      return;
    }

    let target = hash.trim();
    setBusy(true);
    setReport(null);

    try {
      if (file) {
        setStatus('Calculando SHA-256 localmente…');
        target = await sha256(file);
        setHash(target);
      }

      if (!isSha256(target)) {
        throw new Error('Selecciona un APK o introduce un SHA-256 válido.');
      }

      setStatus('Consultando VirusTotal…');
      const result = await getFileReport(target, apiKey);
      setReport(result);
      setStatus('Informe encontrado.');
    } catch (error: unknown) {
      if (isNotFound(error) && file) {
        setStatus('El hash no tiene informe. Puedes autorizar la subida del APK.');
      } else if (isNotFound(error)) {
        setStatus('No se encontró el hash. No se ha subido ningún archivo.');
      } else {
        setStatus(errorMessage(error));
      }
    } finally {
      setBusy(false);
    }
  }

  async function confirmUpload() {
    if (!file || !apiKey.trim() || busy) return;

    const confirmed = window.confirm(
      'La subida estándar de VirusTotal puede compartir el archivo y sus indicadores con su comunidad. ¿Confirmas que quieres subir este APK?'
    );
    if (!confirmed) return;

    setBusy(true);
    try {
      setStatus('Subiendo archivo…');
      const result = await uploadFile(file, apiKey);
      setReport(result);
      setStatus(
        `Subida aceptada. ID de análisis: ${result.data?.id || 'no disponible'}. La subida no significa que el análisis haya terminado.`
      );
    } catch (error: unknown) {
      setStatus(errorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="shell">
      <header>
        <div className="brand">
          <ShieldCheck />
          <div><b>HARDAX VT</b><small>INTELLIGENCE · 0.1.2</small></div>
        </div>
        <span className="pill">LOCAL-FIRST</span>
      </header>
      <main>
        <section className="hero">
          <p className="eyebrow">THREAT INTELLIGENCE WORKSPACE</p>
          <h1>Conoce lo que revela<br /><em>cada hash.</em></h1>
          <p>Consulta informes de VirusTotal y conserva los datos originales.</p>
        </section>
        <section className="panel">
          <label><KeyRound size={16} /> API KEY</label>
          <input
            type="password"
            value={apiKey}
            onChange={event => setApiKey(event.target.value)}
            placeholder="Introduce tu clave VirusTotal"
            autoComplete="off"
            spellCheck={false}
          />
          <small className="hint">Solo memoria de esta sesión. No se guarda en el navegador. No uses esta versión en un equipo compartido.</small>

          <label><Fingerprint size={16} /> SHA-256</label>
          <input
            value={hash}
            onChange={event => { setHash(event.target.value); setFile(null); }}
            placeholder="Pega un SHA-256 de 64 caracteres"
            spellCheck={false}
            autoCapitalize="off"
          />

          <div className="or">o selecciona un APK</div>
          <label className="file">
            <Upload size={17} />
            <span>{file ? file.name : 'Seleccionar archivo APK'}</span>
            <input
              type="file"
              accept=".apk,application/vnd.android.package-archive,application/octet-stream"
              onChange={event => { setFile(event.target.files?.[0] || null); setHash(''); setReport(null); }}
            />
          </label>
          <button disabled={busy || (!validHash && !file)} onClick={runLookup}>
            {busy ? 'Consultando…' : 'Consultar VirusTotal'}
          </button>
          <div className="status" role="status" aria-live="polite">{status}</div>
          {status.includes('autorizar la subida') && (
            <button className="secondary" disabled={busy} onClick={confirmUpload}>
              Confirmar subida del APK
            </button>
          )}
        </section>

        {report && (
          <section className="panel result">
            <h2>Respuesta recibida</h2>
            <p className="hint">Se conserva la respuesta original de la API.</p>
            <div className="actions">
              <button onClick={() => downloadJson(report)}>
                <FileJson size={17} /> JSON completo
              </button>
              <button className="secondary" onClick={() => downloadHtml(report)}>
                <FileCode2 size={17} /> HTML interactivo
              </button>
            </div>
            <details>
              <summary>Ver JSON original</summary>
              <pre>{JSON.stringify(report, null, 2)}</pre>
            </details>
          </section>
        )}
        <footer>Sin publicidad · Sin telemetría · API v3 · No sube archivos automáticamente</footer>
      </main>
    </div>
  );
}