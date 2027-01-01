export type VtEnvelope = {
  data?: {
    id?: string;
    type?: string;
    attributes?: Record<string, unknown>;
    links?: Record<string, unknown>;
  };
  error?: { code?: string; message?: string };
};

export type VtApiError = Error & {
  status?: number;
  code?: string;
};

const BASE = 'https://www.virustotal.com/api/v3';

export function isSha256(value: string): boolean {
  return /^[a-fA-F0-9]{64}$/.test(value.trim());
}

export async function sha256(file: File): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error('Este navegador no permite calcular SHA-256 de forma segura. Usa un navegador moderno en HTTPS.');
  }

  const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
  return [...new Uint8Array(digest)]
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('');
}

async function request(
  path: string,
  apiKey: string,
  init: RequestInit = {}
): Promise<VtEnvelope> {
  const normalizedKey = apiKey.trim();
  if (!normalizedKey) throw new Error('La API Key de VirusTotal es obligatoria.');

  let response: Response;
  try {
    response = await fetch(`${BASE}${path}`, {
      ...init,
      headers: {
        accept: 'application/json',
        'x-apikey': normalizedKey,
        ...init.headers
      }
    });
  } catch {
    throw new Error(
      'No se recibió respuesta de VirusTotal. En la versión web puede ser un bloqueo CORS del navegador; en Android comprueba la conexión a Internet y que instalaste la versión más reciente de la app.'
    );
  }

  const body: VtEnvelope = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error: VtApiError = new Error(
      body.error?.message || `VirusTotal respondió HTTP ${response.status}.`
    );
    error.status = response.status;
    error.code = body.error?.code;
    throw error;
  }

  return body;
}

export async function getFileReport(
  hash: string,
  apiKey: string
): Promise<VtEnvelope> {
  if (!isSha256(hash)) {
    throw new Error('El SHA-256 debe contener exactamente 64 caracteres hexadecimales.');
  }

  return request(`/files/${hash.trim().toLowerCase()}`, apiKey);
}

export async function uploadFile(
  file: File,
  apiKey: string
): Promise<VtEnvelope> {
  const maxBytes = 32 * 1024 * 1024;
  if (file.size === 0) throw new Error('El archivo seleccionado está vacío.');
  if (file.size > maxBytes) {
    throw new Error('Este módulo admite subidas de hasta 32 MB. Los archivos mayores requieren el flujo /files/upload_url de VirusTotal.');
  }

  const form = new FormData();
  form.append('file', file, file.name);
  return request('/files', apiKey, { method: 'POST', body: form });
}
