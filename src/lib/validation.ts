import { z } from 'zod';

/**
 * Phone validation for Egyptian numbers
 * Format: +20 followed by 10 digits (e.g., +20 100 123 4567)
 */
export const egyptianPhoneRegex = /^\+20[0-9]{10}$/;

/**
 * Validate Egyptian phone number
 */
export function isValidEgyptianPhone(phone: string): boolean {
  // Clean the phone number
  const cleaned = phone.replace(/[\s-]/g, '');
  return egyptianPhoneRegex.test(cleaned);
}

/**
 * Format phone number to standard format
 */
export function formatPhoneNumber(phone: string): string {
  // Remove spaces and dashes
  let cleaned = phone.replace(/[\s-]/g, '');

  // If starts with 0, add country code
  if (cleaned.startsWith('0')) {
    cleaned = '+20' + cleaned.substring(1);
  }

  // If doesn't have +, add it
  if (!cleaned.startsWith('+')) {
    if (cleaned.startsWith('20')) {
      cleaned = '+' + cleaned;
    } else {
      cleaned = '+20' + cleaned;
    }
  }

  return cleaned;
}

// Payment method enum
export const paymentMethodSchema = z.enum(['card', 'instapay']);

// Validation Schemas
export const checkoutSchema = z.object({
  fullName: z.string()
    .min(2, 'الاسم يجب أن يكون حرفين على الأقل')
    .max(100, 'الاسم طويل جداً'),
  phone: z.string()
    .min(10, 'رقم الهاتف غير صحيح')
    .refine((val) => {
      const formatted = formatPhoneNumber(val);
      return isValidEgyptianPhone(formatted);
    }, 'يرجى إدخال رقم جوال مصري صحيح'),
  email: z.string().email('البريد الإلكتروني غير صحيح').optional().or(z.literal('')),
  productId: z.string().uuid('معرف المنتج غير صحيح'),
  paymentMethod: paymentMethodSchema,
});

export const productSchema = z.object({
  slug: z.string().min(1).max(100),
  nameAr: z.string().min(1).max(200),
  nameEn: z.string().max(200).optional(),
  shortDescAr: z.string().min(1).max(500),
  longDescAr: z.string().min(1),
  taglineAr: z.string().max(200).optional(),
  benefitsListAr: z.array(z.string()).optional(),
  whoItsForAr: z.string().optional(),
  priceAmount: z.number().int().positive(),
  priceCurrency: z.string().default('EGP'),
  compareAtPrice: z.number().int().positive().optional().nullable(),
  category: z.string().default('general'),
  pdfFilePath: z.string().optional(), // Now optional - files managed separately
  fileSizeMb: z.number().optional().nullable(),
  pageCount: z.number().int().optional().nullable(),
  coverImageUrl: z.string().optional().nullable(),
  previewImages: z.array(z.string()).optional().nullable(),
  averageRating: z.number().optional().nullable(),
  reviewCount: z.number().int().optional(),
  metaTitleAr: z.string().max(60).optional().nullable(),
  metaDescAr: z.string().max(160).optional().nullable(),
  isActive: z.boolean().default(true),
  displayOrder: z.number().int().default(0),
});

export const refundSchema = z.object({
  orderId: z.string().uuid(),
  reason: z.string().min(10, 'يرجى ذكر سبب واضح للاسترجاع').max(1000),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type RefundInput = z.infer<typeof refundSchema>;
