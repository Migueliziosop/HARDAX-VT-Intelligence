import { useMemo, useState } from 'react';
import { Fingerprint, ShieldCheck, FileJson, FileCode2, Upload, KeyRound } from 'lucide-react';
import { getFileReport, isSha256, sha256, uploadFile, type VtEnvelope } from './vt';
import { downloadHtml, downloadJson } from './export';

export default function App() {
  const [apiKey, setApiKey] = useState('');
  const [hash, setHash] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [report, setReport] = useState<VtEnvelope | null>(null);
  const [status, setStatus] = useState('Listo para analizar');
  const [busy, setBusy] = useState(false);
  const validHash = useMemo(() => isSha256(hash), [hash]);

  async function runLookup() {
    if (!apiKey.trim()) return setStatus('Introduce tu API Key.');
    let target = hash.trim();
    setBusy(true); setReport(null);
    try {
      if (file) { setStatus('Calculando SHA-256 localmente…'); target = await sha256(file); setHash(target); }
      if (!isSha256(target)) throw new Error('Selecciona un APK o introduce un SHA-256 válido.');
      setStatus('Consultando VirusTotal…');
      const result = await getFileReport(target, apiKey.trim());
      setReport(result); setStatus('Informe encontrado.');
    } catch (e: any) {
      if (e.status === 404 && file) {
        setStatus('El hash no tiene informe. Puedes autorizar la subida del APK.');
      } else if (e.status === 404) setStatus('No se encontró el hash. No se ha subido ningún archivo.');
      else setStatus(e.message || 'Error de consulta.');
    } finally { setBusy(false); }
  }

  async function confirmUpload() {
    if (!file || !apiKey.trim()) return;
    if (!window.confirm('La subida estándar de VirusTotal puede compartir el archivo y sus indicadores con la comunidad. ¿Confirmas que quieres subirlo?')) return;
    setBusy(true);
    try { setStatus('Subiendo archivo…'); const result = await uploadFile(file, apiKey.trim()); setReport(result); setStatus(`Subida aceptada. ID de análisis: ${result.data?.id || 'no disponible'}`); }
    catch (e: any) { setStatus(e.message || 'No se pudo subir el archivo.'); }
    finally { setBusy(false); }
  }

  return <div className="shell"><header><div className="brand"><ShieldCheck/><div><b>HARDAX VT</b><small>INTELLIGENCE · 0.1.0</small></div></div><span className="pill">LOCAL-FIRST</span></header>
    <main><section className="hero"><p className="eyebrow">THREAT INTELLIGENCE WORKSPACE</p><h1>Conoce lo que revela<br/><em>cada hash.</em></h1><p>Consulta informes de VirusTotal y conserva los datos originales.</p></section>
    <section className="panel"><label><KeyRound size={16}/> API KEY</label><input type="password" value={apiKey} onChange={e=>setApiKey(e.target.value)} placeholder="Introduce tu clave VirusTotal" autoComplete="off"/><small className="hint">Solo memoria de esta sesión. No se guarda en el navegador.</small>
      <label><Fingerprint size={16}/> SHA-256</label><input value={hash} onChange={e=>{setHash(e.target.value);setFile(null)}} placeholder="Pega un SHA-256 de 64 caracteres" spellCheck={false}/>
      <div className="or">o selecciona un APK</div><label className="file"><Upload size={17}/><span>{file ? file.name : 'Seleccionar archivo APK'}</span><input type="file" accept=".apk,application/vnd.android.package-archive,application/octet-stream" onChange={e=>{setFile(e.target.files?.[0] || null);setHash('')}}/></label>
      <button disabled={busy || (!validHash && !file)} onClick={runLookup}>{busy ? 'Consultando…' : 'Consultar VirusTotal'}</button><div className="status">{status}</div>
      {status.includes('autorizar la subida') && <button className="secondary" disabled={busy} onClick={confirmUpload}>Confirmar subida del APK</button>}
    </section>
    {report && <section className="panel result"><h2>Respuesta recibida</h2><p className="hint">Se conserva la respuesta original de la API.</p><div className="actions"><button onClick={()=>downloadJson(report)}><FileJson size={17}/> JSON completo</button><button className="secondary" onClick={()=>downloadHtml(report)}><FileCode2 size={17}/> HTML interactivo</button></div><details><summary>Ver JSON original</summary><pre>{JSON.stringify(report,null,2)}</pre></details></section>}
    <footer>Sin publicidad · Sin telemetría · API v3 · No sube archivos automáticamente</footer></main></div>;
}