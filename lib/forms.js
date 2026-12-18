// Shared form helpers (client side).

export const RULES = {
  mobile: (v) => /^[6-9]\d{9}$/.test(v.replace(/\D/g, '')),
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  pin: (v) => /^\d{6}$/.test(v),
};

// Returns 'sent', 'error' or 'preview'. Without an endpoint nothing leaves the browser.
export async function submitForm(endpoint, data) {
  if (!endpoint) return 'preview';
  try {
    const r = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    return r.ok ? 'sent' : 'error';
  } catch {
    return 'error';
  }
}
