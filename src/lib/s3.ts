import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand, HeadObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { v4 as uuidv4 } from 'uuid';

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'eu-central-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

const BUCKET_NAME = process.env.S3_BUCKET_NAME || 'rasheqa-pdfs';

export interface UploadedPdfFile {
  id: string;
  name: string;
  path: string;
  sizeMb: number;
  uploadedAt: string;
}

/**
 * Upload a PDF file to S3 with unique ID
 */
export async function uploadPdfToS3(
  file: Buffer,
  filename: string,
  metadata?: Record<string, string>
): Promise<UploadedPdfFile> {
  const fileId = uuidv4();
  const sanitizedFilename = filename.replace(/[^a-zA-Z0-9.-]/g, '_');
  const path = `products/${fileId}-${sanitizedFilename}`;

  // Sanitize metadata values - S3 headers only support ASCII
  const sanitizedMetadata: Record<string, string> = {};
  if (metadata) {
    for (const [key, value] of Object.entries(metadata)) {
      // Only include ASCII-safe values
      if (/^[\x00-\x7F]*$/.test(value)) {
        sanitizedMetadata[key] = value;
      }
    }
  }
  sanitizedMetadata['fileId'] = fileId;
  // Store original filename as base64 to preserve Unicode characters
  sanitizedMetadata['originalNameBase64'] = Buffer.from(filename).toString('base64');

  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: path,
    Body: file,
    ContentType: 'application/pdf',
    ServerSideEncryption: 'AES256',
    ContentDisposition: 'inline', // View in browser, not download
    Metadata: sanitizedMetadata,
  });

  await s3Client.send(command);

  const sizeMb = parseFloat((file.length / (1024 * 1024)).toFixed(2));

  return {
    id: fileId,
    name: filename,
    path,
    sizeMb,
    uploadedAt: new Date().toISOString(),
  };
}

/**
 * Check if a file exists in S3
 */
export async function fileExistsInS3(path: string): Promise<boolean> {
  try {
    const command = new HeadObjectCommand({
      Bucket: BUCKET_NAME,
      Key: path,
    });
    await s3Client.send(command);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get a presigned URL for PDF viewing (time-limited, secure)
 * Returns URL that forces inline viewing (not download)
 */
export async function getPresignedPdfUrl(
  path: string,
  expiresInSeconds: number = 3600 // 1 hour default
): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: path,
    ResponseContentType: 'application/pdf',
    ResponseContentDisposition: 'inline', // View in browser, not download
  });
  
  const url = await getSignedUrl(s3Client, command, { expiresIn: expiresInSeconds });
  return url;
}

/**
 * Get presigned URLs for multiple PDF files
 */
export async function getPresignedPdfUrls(
  paths: string[],
  expiresInSeconds: number = 3600
): Promise<{ path: string; url: string }[]> {
  const results = await Promise.all(
    paths.map(async (path) => ({
      path,
      url: await getPresignedPdfUrl(path, expiresInSeconds),
    }))
  );
  return results;
}

/**
 * Get PDF file stream for server-side proxy
 */
export async function getPdfStream(path: string) {
  const command = new GetObjectCommand({
    Bucket: BUCKET_NAME,
    Key: path,
  });
  
  const response = await s3Client.send(command);
  return response.Body;
}

/**
 * Delete a PDF from S3
 */
export async function deletePdf(path: string): Promise<void> {
  const command = new DeleteObjectCommand({
    Bucket: BUCKET_NAME,
    Key: path,
  });
  
  await s3Client.send(command);
}

/**
 * Delete multiple PDFs from S3
 */
export async function deletePdfs(paths: string[]): Promise<void> {
  await Promise.all(paths.map(path => deletePdf(path)));
}

export default s3Client;
