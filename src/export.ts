export function downloadJson(data: unknown, filename = 'hardax-vt-report.json') {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
  downloadBlob(blob, filename);
}

export function downloadHtml(data: any, filename = 'hardax-vt-report.html') {
  const safe = JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
  const html = `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HARDAX VT Intelligence Report</title><style>body{font:15px system-ui;background:#10131d;color:#e8ecf7;margin:0;padding:24px}main{max-width:1000px;margin:auto}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#1b2130;padding:18px;border-radius:12px}h1{color:#8dd8ff}.muted{color:#aab4c8}</style><main><h1>HARDAX VT Intelligence</h1><p class="muted">Informe exportado. Datos originales de VirusTotal, sin interpretación automática.</p><pre id="data"></pre></main><script type="application/json" id="report">${safe}</script><script>const d=JSON.parse(document.getElementById('report').textContent);document.getElementById('data').textContent=JSON.stringify(d,null,2);</script></html>`;
  downloadBlob(new Blob([html], { type: 'text/html;charset=utf-8' }), filename);
}
function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob); const a = document.createElement('a');
  a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url);
}