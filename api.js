// Small helper for talking to the Apps Script backend.
// Body is sent as text/plain so the browser does not need a CORS preflight.
window.api = async function (action, payload) {
  const url = window.PORTAL_CONFIG.API_URL;
  if (!url || url.indexOf('http') !== 0) throw new Error('API_URL is not set in config.js');
  const res = await fetch(url, {
    method: 'POST',
    body: JSON.stringify(Object.assign({ action: action }, payload || {}))
  });
  const out = await res.json();
  if (!out.ok) throw new Error(out.error || 'Request failed');
  return out.data;
};

window.esc = function (s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
};
