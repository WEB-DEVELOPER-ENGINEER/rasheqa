import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'eu-central-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

const BUCKET_NAME = process.env.S3_BUCKET_NAME || 'rasheqa-pdfs';

/**
 * Upload a PDF file to S3
 */
export async function uploadPdfToS3(
  file: Buffer,
  filename: string,
  metadata?: Record<string, string>
): Promise<{ path: string; url: string }> {
  const path = `products/${Date.now()}-${filename}`;
  
  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: path,
    Body: file,
    ContentType: 'application/pdf',
    ServerSideEncryption: 'AES256',
    Metadata: metadata,
  });
  
  await s3Client.send(command);
  
  return {
    path,
    url: `https://${BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${path}`,
  };
}

/**
 * Get a presigned URL for PDF viewing (time-limited, secure)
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

export default s3Client;
