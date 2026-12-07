import { content, contactConfig } from '@/content';

/**
 * Booking / enquiry delivery.
 * Composes a pre-filled WhatsApp message or mailto draft.
 * Returns null when no channel is configured (the UI hides the form).
 */

export interface BookingDetails {
  practice: string;
  format: 'Online' | 'In person';
  date: string;
  time: string;
  timezone: string;
  name: string;
  message: string;
}

export const hasBookingChannel = () =>
  Boolean(contactConfig.whatsapp || contactConfig.email);

export function composeEnquiryText(details: BookingDetails): string {
  const lines = [
    `Namaste Vignesh — I would like to enquire about a session.`,
    ``,
    `Practice: ${details.practice}`,
    `Format: ${details.format}`,
    `Preferred date: ${details.date}`,
    `Preferred time: ${details.time} (${details.timezone})`,
  ];
  if (details.name.trim()) lines.push(`Name: ${details.name.trim()}`);
  if (details.message.trim()) lines.push(``, `Message: ${details.message.trim()}`);
  lines.push(``, `I understand this is an enquiry, not a confirmed reservation.`);
  return lines.join('\n');
}

export function whatsappUrl(text: string): string | null {
  if (!contactConfig.whatsapp) return null;
  return `https://wa.me/${contactConfig.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mailtoUrl(text: string, subject: string): string | null {
  if (!contactConfig.email) return null;
  return `mailto:${contactConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}

export function submitEnquiry(
  details: BookingDetails,
  channel: 'whatsapp' | 'email',
): { url: string; kind: 'whatsapp' | 'email' } | { error: string } {
  const text = composeEnquiryText(details);
  const url =
    channel === 'whatsapp'
      ? whatsappUrl(text)
      : mailtoUrl(text, `Session enquiry — ${details.practice}`);
  if (!url) return { error: 'That channel is not configured yet.' };
  return { url, kind: channel };
}

export function composeContactText(name: string, email: string, message: string): string {
  const lines = [`Namaste Vignesh —`, ``, message.trim() || 'I would like to get in touch.'];
  if (name.trim()) lines.push(``, `Name: ${name.trim()}`);
  if (email.trim()) lines.push(`Email: ${email.trim()}`);
  return lines.join('\n');
}

export const availableChannels = (): ('whatsapp' | 'email')[] => {
  const channels: ('whatsapp' | 'email')[] = [];
  if (contactConfig.whatsapp) channels.push('whatsapp');
  if (contactConfig.email) channels.push('email');
  return channels;
};

export { content };
