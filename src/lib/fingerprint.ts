/**
 * Device Fingerprinting for Content Protection
 * Used to bind access links to specific devices
 */

interface DeviceComponents {
  userAgent: string;
  language: string;
  colorDepth: number;
  screenResolution: string;
  timezone: string;
  platform: string;
  hardwareConcurrency: number;
  deviceMemory: number | string;
}

/**
 * Collect device fingerprint components
 * Run this on the client side
 */
export function collectDeviceFingerprint(): DeviceComponents {
  if (typeof window === 'undefined') {
    throw new Error('Device fingerprinting must run on client side');
  }

  return {
    userAgent: navigator.userAgent,
    language: navigator.language,
    colorDepth: screen.colorDepth,
    screenResolution: `${screen.width}x${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    platform: navigator.platform,
    hardwareConcurrency: navigator.hardwareConcurrency || 1,
    deviceMemory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory || 'unknown',
  };
}

/**
 * Generate fingerprint string from components
 */
export function generateFingerprintString(components: DeviceComponents): string {
  return JSON.stringify(components);
}

/**
 * Hash fingerprint using SHA-256 (client-side)
 */
export async function hashFingerprint(fingerprintString: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(fingerprintString);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
}

/**
 * Get complete device fingerprint hash
 * Call this on the client to get the full hash
 */
export async function getDeviceFingerprint(): Promise<string> {
  const components = collectDeviceFingerprint();
  const fingerprintString = generateFingerprintString(components);
  const hash = await hashFingerprint(fingerprintString);
  return hash;
}

/**
 * Get device info for storage (non-hashed, for logging)
 */
export function getDeviceInfo(): Record<string, unknown> {
  if (typeof window === 'undefined') {
    return {};
  }

  return {
    userAgent: navigator.userAgent,
    language: navigator.language,
    screenResolution: `${screen.width}x${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    platform: navigator.platform,
  };
}
