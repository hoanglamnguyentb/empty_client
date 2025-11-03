const BASE =
  process.env.NEXT_PUBLIC_BASE_API_URL || 'http://localhost:7116/api';

const buildUrl = (url: string) =>
  url.startsWith('/') ? BASE + url : `${BASE}/${url}`;

function getClientToken(): string {
  if (typeof window === 'undefined') return '';
  const match = document.cookie.match(/(?:^|;\s*)token=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : '';
}

export async function http<T>(
  url: string,
  options: RequestInit = {}
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  // ✅ CLIENT token
  const clientToken = getClientToken();
  if (clientToken) {
    headers.Authorization = `Bearer ${clientToken}`;
  }

  const res = await fetch(buildUrl(url), {
    ...options,
    headers,
    cache: 'no-store',
  });

  if (!res.ok) {
    let msg = `Error ${res.status}`;
    try {
      const err = await res.json();
      msg = err.message || msg;
    } catch {}
    throw new Error(msg);
  }

  if (res.status === 204) return null as T;

  return res.json();
}

export const api = {
  get: <T>(url: string) => http<T>(url),
  post: <TRes, TBody>(url: string, body: TBody) =>
    http<TRes>(url, { method: 'POST', body: JSON.stringify(body) }),
  put: <TRes, TBody>(url: string, body: TBody) =>
    http<TRes>(url, { method: 'PUT', body: JSON.stringify(body) }),
  delete: <TRes>(url: string) => http<TRes>(url, { method: 'DELETE' }),
};
