export interface AdminTokenPayload {
  token: string;
  expiredAt?: string;
}

const ADMIN_TOKEN_KEY = 'adminToken';

export function getAdminToken(): AdminTokenPayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ADMIN_TOKEN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AdminTokenPayload;
    if (!parsed.token) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function setAdminToken(payload: AdminTokenPayload) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(ADMIN_TOKEN_KEY, JSON.stringify(payload));
}

export function clearAdminToken() {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(ADMIN_TOKEN_KEY);
}
