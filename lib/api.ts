const BASE =
  process.env.NEXT_PUBLIC_BASE_API_URL || 'https://localhost:7116/api';
console.log('BASE', BASE);

export const api = {
  get: async (url: string) => {
    const res = await fetch(BASE + url);
    console.log('res', res);
    return res.json();
  },

  post: async (url: string, body: unknown) => {
    const res = await fetch(BASE + url, {
      method: 'POST',
      body: JSON.stringify(body),
      headers: { 'Content-Type': 'application/json' },
    });
    return res.json();
  },

  put: async (url: string, body: unknown) => {
    const res = await fetch(BASE + url, {
      method: 'PUT',
      body: JSON.stringify(body),
      headers: { 'Content-Type': 'application/json' },
    });
    return res.json();
  },

  delete: async (url: string) => {
    const res = await fetch(BASE + url, {
      method: 'DELETE',
    });
    return res.json();
  },
};
