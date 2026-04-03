import { randomUUID } from 'crypto';
import path from 'path';
import fs from 'fs/promises';

/**
 * Allowed image MIME types for testimonial uploads
 */
const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;

/**
 * Maximum file size in bytes (5MB)
 */
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

/**
 * File extension mapping for allowed types
 */
const MIME_TO_EXTENSION: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

/**
 * Validation result for image uploads
 */
export interface ImageValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * Validates if a file is an allowed image format
 * 
 * @param file - The file to validate
 * @returns Validation result with error message if invalid
 */
export function validateImageFormat(file: File): ImageValidationResult {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type as any)) {
    return {
      valid: false,
      error: 'يرجى رفع صورة بصيغة JPEG أو PNG أو WebP',
    };
  }
  
  return { valid: true };
}

/**
 * Validates if a file size is within the allowed limit
 * 
 * @param file - The file to validate
 * @returns Validation result with error message if invalid
 */
export function validateImageSize(file: File): ImageValidationResult {
  if (file.size > MAX_FILE_SIZE) {
    return {
      valid: false,
      error: 'حجم الصورة يجب أن يكون أقل من 5 ميجابايت',
    };
  }
  
  return { valid: true };
}

/**
 * Validates both format and size of an image file
 * 
 * @param file - The file to validate
 * @returns Validation result with error message if invalid
 */
export function validateImage(file: File): ImageValidationResult {
  const formatValidation = validateImageFormat(file);
  if (!formatValidation.valid) {
    return formatValidation;
  }
  
  const sizeValidation = validateImageSize(file);
  if (!sizeValidation.valid) {
    return sizeValidation;
  }
  
  return { valid: true };
}

/**
 * Generates a unique filename for an uploaded image
 * 
 * @param originalFilename - The original filename (used to extract extension)
 * @param mimeType - The MIME type of the file
 * @returns A unique filename with UUID and appropriate extension
 */
export function generateUniqueFilename(
  originalFilename: string,
  mimeType: string
): string {
  const uuid = randomUUID();
  
  // Try to get extension from MIME type first
  const extensionFromMime = MIME_TO_EXTENSION[mimeType];
  if (extensionFromMime) {
    return `${uuid}${extensionFromMime}`;
  }
  
  // Fallback to original file extension
  const originalExtension = path.extname(originalFilename);
  return `${uuid}${originalExtension}`;
}

/**
 * Gets the directory path for testimonial images for a specific funnel
 * Uses PUBLIC_DIR environment variable in production (standalone mode)
 * 
 * @param funnelId - The ID of the funnel
 * @returns The absolute path to the testimonial images directory
 */
export function getTestimonialImagesDirectory(funnelId: string): string {
  // In standalone mode, PUBLIC_DIR should point to the actual public directory
  // Default to process.cwd()/public for development
  const publicDir = process.env.PUBLIC_DIR || path.join(process.cwd(), 'public');
  
  return path.join(publicDir, 'images', 'funnels', 'testimonials', funnelId);
}

/**
 * Gets the full file path for a testimonial image
 * 
 * @param funnelId - The ID of the funnel
 * @param filename - The filename of the image
 * @returns The full path to the image file
 */
export function getTestimonialImagePath(
  funnelId: string,
  filename: string
): string {
  return path.join(getTestimonialImagesDirectory(funnelId), filename);
}

/**
 * Gets the public URL for a testimonial image
 * 
 * @param funnelId - The ID of the funnel
 * @param filename - The filename of the image
 * @returns The public URL path to access the image
 */
export function getTestimonialImageUrl(
  funnelId: string,
  filename: string
): string {
  return `/images/funnels/testimonials/${funnelId}/${filename}`;
}

/**
 * Ensures the directory structure exists for testimonial images
 * Creates the directory if it doesn't exist
 * 
 * @param funnelId - The ID of the funnel
 * @returns Promise that resolves when directory is ready
 */
export async function ensureTestimonialImagesDirectory(
  funnelId: string
): Promise<void> {
  const directory = getTestimonialImagesDirectory(funnelId);
  await fs.mkdir(directory, { recursive: true });
}

/**
 * Deletes a testimonial image file from the file system
 * 
 * @param funnelId - The ID of the funnel
 * @param filename - The filename of the image to delete
 * @returns Promise that resolves when file is deleted
 */
export async function deleteTestimonialImage(
  funnelId: string,
  filename: string
): Promise<void> {
  const filePath = getTestimonialImagePath(funnelId, filename);
  try {
    await fs.unlink(filePath);
  } catch (error) {
    // Log error but don't throw - database is source of truth
    console.error(`Failed to delete testimonial image: ${filePath}`, error);
  }
}
