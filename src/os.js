// Best guess at the visitor's desktop OS, so the hero can offer the right download.
export function detectOS() {
  if (typeof navigator === 'undefined') return 'mac';
  const p = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent).toLowerCase();
  if (p.includes('win')) return 'windows';
  if (p.includes('linux') || p.includes('x11')) return 'linux';
  return 'mac';
}
