import { v4 as uuidv4 } from 'uuid';
import crypto from 'crypto';

/**
 * Generate unique order number
 * Format: ORD-YYYYMMDD-RANDOM6
 */
export function generateOrderNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();

  return `ORD-${year}${month}${day}-${random}`;
}

/**
 * Generate secure token for download links
 * 64-character hex string
 */
export function generateSecureToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Generate UUID v4
 */
export function generateId(): string {
  return uuidv4();
}

/**
 * Hash device fingerprint using SHA-256
 */
export function hashDeviceFingerprint(fingerprint: string): string {
  return crypto.createHash('sha256').update(fingerprint).digest('hex');
}

/**
 * Format price for display
 * Database stores in EGP, display as EGP without decimals
 */
export function formatPrice(amount: number, currency: string = 'EGP'): string {
  return new Intl.NumberFormat('ar-EG', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format price as simple number (for display without currency symbol)
 * Database stores in EGP, display as EGP without decimals
 */
export function formatPriceNumber(amount: number): string {
  return new Intl.NumberFormat('ar-EG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Convert EGP to piastres (deprecated - keeping for backward compatibility)
 */
export function toPiastres(egp: number): number {
  return Math.round(egp * 100);
}

/**
 * Convert piastres to EGP (deprecated - keeping for backward compatibility)
 */
export function toEgp(piastres: number): number {
  return piastres / 100;
}

/**
 * Generate WhatsApp message link
 */
export function getWhatsAppLink(phone: string, message: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

/**
 * Format date for Arabic display
 */
export function formatDateAr(date: Date | string): string {
  const d = new Date(date);
  return new Intl.DateTimeFormat('ar-EG', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d);
}

/**
 * Calculate expiration date
 */
export function getExpirationDate(days: number): Date {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

/**
 * Check if date is expired
 */
export function isExpired(date: Date | string): boolean {
  return new Date(date) < new Date();
}

/**
 * Get days remaining until expiration
 */
export function getDaysRemaining(expirationDate: Date | string): number {
  const now = new Date();
  const expiry = new Date(expirationDate);
  const diff = expiry.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/**
 * Slugify Arabic text for URLs
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^\u0621-\u064Aa-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Truncate text with ellipsis
 */
export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
}

/**
 * Get site URL (with or without trailing slash)
 * Prioritizes environment variables, falls back to production domain
 */
export function getSiteUrl(path: string = ''): string {
  const baseUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_BASE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://rasheqa.shop';

  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  // Ensure no double slashes if baseUrl ends with /
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
  return `${normalizedBase}${cleanPath}`;
}
