import { z } from 'zod';

// Turkish phone number: accepts 05XX..., +905XX..., 905XX..., with optional spaces/dashes
const phoneRegex = /^(\+?90|0)?\s*5\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/;

export const leadSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, 'Ad soyad en az 2 karakter olmalıdır')
    .max(120, 'Ad soyad çok uzun'),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Geçerli bir Türkiye cep telefonu giriniz (05XX XXX XX XX)'),
  email: z
    .string()
    .trim()
    .email('Geçerli bir e-posta adresi giriniz')
    .max(160)
    .optional()
    .or(z.literal('')),
  unit_type: z
    .enum(['Tip3', 'Tip4', 'Tip5', 'Belirsiz'])
    .default('Belirsiz'),
  budget_range: z
    .enum(['Goruseyim', 'Nakit', 'Taksit', 'Kredi', 'Belirsiz'])
    .default('Belirsiz'),
  buyer_type: z
    .enum(['Genc_Cift', 'Buyuyen_Aile', 'Genis_Aile', 'Yatirimci', 'Gurbetci', 'Diger'])
    .default('Diger'),
  message: z.string().trim().max(2000).optional().or(z.literal('')),
  kvkk_consent: z.boolean().refine((v) => v === true, {
    message: 'KVKK aydınlatma metnini onaylamanız gerekmektedir'
  }),
  source: z.string().max(80).optional(),
  utm_source: z.string().max(120).optional(),
  utm_medium: z.string().max(120).optional(),
  utm_campaign: z.string().max(120).optional(),
  // Honeypot (must stay empty)
  website: z.string().max(0).optional()
});

export type LeadInput = z.infer<typeof leadSchema>;

export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('90')) return '+' + digits;
  if (digits.startsWith('0')) return '+90' + digits.slice(1);
  if (digits.startsWith('5')) return '+90' + digits;
  return '+' + digits;
}
