import { t } from '../../idioma/idioma';
export const ANTUM_DEFAULT_WHATSAPP = '5547988431352';

function onlyDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = onlyDigits(phone) || ANTUM_DEFAULT_WHATSAPP;
  const normalized = digits.startsWith('55') ? digits : `55${digits}`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(t(message))}`;
}

export function sanitizeExternalUrl(url?: string): string {
  if (!url) return '#';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('/')) return trimmed;
  return '#';
}
