// Shared form helpers (client side).

export const RULES = {
  mobile: (v) => /^[6-9]\d{9}$/.test(v.replace(/\D/g, '')),
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
  pin: (v) => /^\d{6}$/.test(v),
};

// Posts to the Google Apps Script web app in google-apps-script/Code.gs.
// Returns 'sent', 'error' or 'preview'. Without an endpoint nothing leaves the browser.
export async function submitForm(endpoint, data) {
  if (!endpoint) return 'preview';
  try {
    const r = await fetch(endpoint, {
      method: 'POST',
      // Must stay text/plain: application/json triggers a CORS preflight, which Apps Script cannot answer.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data),
    });
    // Apps Script replies 200 even when saving fails, so check the body too.
    const reply = await r.json();
    return r.ok && reply.ok === true ? 'sent' : 'error';
  } catch {
    return 'error';
  }
}
