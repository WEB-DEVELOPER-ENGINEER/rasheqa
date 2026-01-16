import { writeFile, unlink, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

// Store PDFs in a protected directory outside public (not directly accessible)
const UPLOAD_DIR = path.join(process.cwd(), 'uploads', 'pdfs');

export interface UploadedPdfFile {
  id: string;
  name: string;
  path: string;
  sizeMb: number;
  uploadedAt: string;
}

/**
 * Ensure the upload directory exists
 */
async function ensureUploadDir(): Promise<void> {
  if (!existsSync(UPLOAD_DIR)) {
    await mkdir(UPLOAD_DIR, { recursive: true });
  }
}

/**
 * Upload a PDF file to local storage
 */
export async function uploadPdfLocal(
  file: Buffer,
  filename: string
): Promise<UploadedPdfFile> {
  await ensureUploadDir();

  const fileId = uuidv4();
  // Sanitize filename for filesystem - keep extension
  const ext = path.extname(filename) || '.pdf';
  const safeName = `${fileId}${ext}`;
  const filePath = path.join(UPLOAD_DIR, safeName);

  await writeFile(filePath, file);

  const sizeMb = parseFloat((file.length / (1024 * 1024)).toFixed(2));

  return {
    id: fileId,
    name: filename, // Keep original name for display
    path: safeName, // Store just the filename, not full path
    sizeMb,
    uploadedAt: new Date().toISOString(),
  };
}

/**
 * Delete a PDF file from local storage
 */
export async function deletePdfLocal(filename: string): Promise<void> {
  const filePath = path.join(UPLOAD_DIR, filename);
  try {
    await unlink(filePath);
  } catch (err) {
    // File might not exist, that's okay
    console.error('Error deleting file:', err);
  }
}

/**
 * Get the full path to a PDF file
 */
export function getPdfPath(filename: string): string {
  return path.join(UPLOAD_DIR, filename);
}

/**
 * Check if a PDF file exists
 */
export function pdfExists(filename: string): boolean {
  return existsSync(path.join(UPLOAD_DIR, filename));
}
