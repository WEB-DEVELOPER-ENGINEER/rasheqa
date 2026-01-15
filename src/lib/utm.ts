// Simple UTM capture: call on client page load to store UTM params in sessionStorage
export function captureUtmFromUrl() {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign'];
  keys.forEach((k) => {
    const v = params.get(k);
    if (v) sessionStorage.setItem(k, v);
  });
}

export function getUtm() {
  if (typeof window === 'undefined') return {};
  return {
    utm_source: sessionStorage.getItem('utm_source') || undefined,
    utm_medium: sessionStorage.getItem('utm_medium') || undefined,
    utm_campaign: sessionStorage.getItem('utm_campaign') || undefined,
  };
}
