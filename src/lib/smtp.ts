import nodemailer from 'nodemailer';

const smtpHost = process.env.SMTP_HOST;
const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : undefined;
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;

let transporter: nodemailer.Transporter | null = null;

if (smtpHost && smtpPort && smtpUser && smtpPass) {
  transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465, // true for 465, false for other ports
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });
}

export async function sendSmtpEmail({ from, to, subject, html }: { from: string; to: string; subject: string; html: string }) {
  if (!transporter) {
    throw new Error('SMTP transporter is not configured');
  }

  const info = await transporter.sendMail({ from, to, subject, html });
  return info;
}

export function isSmtpConfigured() {
  return !!transporter;
}

export default transporter;
