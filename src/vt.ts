export type VtEnvelope = { data?: { id?: string; type?: string; attributes?: Record<string, unknown>; links?: Record<string, unknown> }; error?: { code?: string; message?: string } };
const BASE = 'https://www.virustotal.com/api/v3';

export function isSha256(value: string): boolean { return /^[a-fA-F0-9]{64}$/.test(value.trim()); }

export async function sha256(file: File): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function request(path: string, apiKey: string, init: RequestInit = {}): Promise<VtEnvelope> {
  const response = await fetch(`${BASE}${path}`, {
    ...init,
    headers: { 'x-apikey': apiKey, 'accept': 'application/json', ...(init.headers || {}) }
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = body?.error?.message || `VirusTotal respondió HTTP ${response.status}`;
    const error = new Error(message) as Error & { status?: number; code?: string };
    error.status = response.status; error.code = body?.error?.code;
    throw error;
  }
  return body;
}

export async function getFileReport(hash: string, apiKey: string): Promise<VtEnvelope> {
  if (!isSha256(hash)) throw new Error('El SHA-256 debe contener exactamente 64 caracteres hexadecimales.');
  return request(`/files/${hash.trim().toLowerCase()}`, apiKey);
}

export async function uploadFile(file: File, apiKey: string): Promise<VtEnvelope> {
  if (file.size > 32 * 1024 * 1024) throw new Error('Este primer módulo solo admite subidas de hasta 32 MB. La subida grande se implementará con /files/upload_url.');
  const form = new FormData(); form.append('file', file);
  return request('/files', apiKey, { method: 'POST', body: form });
}