import { getAdminToken } from '../auth/tokenStore';

export interface ApiSuccessEnvelope<T> {
  success: true;
  data: T;
  message: string;
  errorCode: null;
}

export interface ApiErrorEnvelope {
  success: false;
  data: null;
  message: string;
  errorCode: string | null;
  details?: unknown;
}

export type ApiEnvelope<T> = ApiSuccessEnvelope<T> | ApiErrorEnvelope;

export interface NormalizedApiError {
  code: string | null;
  message: string;
  details?: unknown;
}

const API_PREFIX = '/api/v1';
const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL as string | undefined;

function buildUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (API_BASE_URL) {
    const base = API_BASE_URL.replace(/\/+$/, '');
    return `${base}${API_PREFIX}${normalizedPath}`;
  }

  if (!path.startsWith('/')) return `${API_PREFIX}/${path}`;
  return `${API_PREFIX}${path}`;
}

function buildHeaders(path: string, init?: RequestInit): HeadersInit {
  const headers: Record<string, string> = {
    Accept: 'application/json',
    ...(init?.headers as Record<string, string> | undefined),
  };

  if (init?.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  // Attach admin token for admin endpoints
  const isAdminPath = path.startsWith('/admin') || path.includes('/admin/');
  if (isAdminPath) {
    const stored = getAdminToken();
    if (stored?.token) {
      headers.Authorization = `Bearer ${stored.token}`;
    }
  }

  return headers;
}

export function normalizeServerError(res: ApiErrorEnvelope): NormalizedApiError {
  return {
    code: res.errorCode,
    message: res.message,
    details: res.details,
  };
}

async function handleResponse<T>(res: Response): Promise<T> {
  const json = (await res.json().catch(() => ({}))) as Partial<ApiEnvelope<T>>;

  if ('success' in json && json.success === true) {
    return (json as ApiSuccessEnvelope<T>).data;
  }

  // Treat anything else as error envelope or generic error
  const err: ApiErrorEnvelope = {
    success: false,
    data: null,
    message: (json as any)?.message || 'Đã xảy ra lỗi. Vui lòng thử lại.',
    errorCode: (json as any)?.errorCode ?? null,
    details: (json as any)?.details,
  };

  throw normalizeServerError(err);
}

export async function apiGet<T>(path: string, init?: RequestInit): Promise<T> {
  const url = buildUrl(path);
  const res = await fetch(url, {
    ...init,
    method: 'GET',
    headers: buildHeaders(path, init),
  });
  return handleResponse<T>(res);
}

export async function apiPost<T>(path: string, body?: unknown, init?: RequestInit): Promise<T> {
  const url = buildUrl(path);
  const headers = buildHeaders(path, init);
  if (body !== undefined && !(headers as any)['Content-Type']) {
    (headers as any)['Content-Type'] = 'application/json';
  }
  const res = await fetch(url, {
    ...init,
    method: 'POST',
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  return handleResponse<T>(res);
}

export async function apiPut<T>(path: string, body?: unknown, init?: RequestInit): Promise<T> {
  const url = buildUrl(path);
  const headers = buildHeaders(path, init);
  if (body !== undefined && !(headers as any)['Content-Type']) {
    (headers as any)['Content-Type'] = 'application/json';
  }
  const res = await fetch(url, {
    ...init,
    method: 'PUT',
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  return handleResponse<T>(res);
}

export async function apiDelete<T>(path: string, init?: RequestInit): Promise<T> {
  const url = buildUrl(path);
  const res = await fetch(url, {
    ...init,
    method: 'DELETE',
    headers: buildHeaders(path, init),
  });
  return handleResponse<T>(res);
}
