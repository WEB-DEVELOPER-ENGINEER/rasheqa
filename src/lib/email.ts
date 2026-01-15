import { Resend } from 'resend';
import { isSmtpConfigured, sendSmtpEmail } from './smtp';

const resend = new Resend(process.env.RESEND_API_KEY);

// Base URL for assets - needed for email images
const getBaseUrl = () => process.env.NEXT_PUBLIC_BASE_URL || 'https://rasheqa.shop';

/**
 * Get the logo URL for email templates
 * Uses absolute URL for proper rendering across email clients
 */
const getLogoUrl = () => `${getBaseUrl()}/logo.webp`;

/**
 * Common email header with logo - compatible with major email clients
 */
const getEmailHeader = () => `
  <div class="header" style="background: linear-gradient(90deg, #286CAF 0%, #7DD6A5 100%); padding: 30px; text-align: center;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0">
      <tr>
        <td align="center">
          <img 
            src="${getLogoUrl()}" 
            alt="رشيقة" 
            width="60" 
            height="60" 
            style="display: block; margin: 0 auto 12px auto; border-radius: 12px; background: white;"
          />
          <h1 style="color: white; margin: 0; font-size: 28px; font-family: 'Cairo', Arial, sans-serif;">رشيقة</h1>
          <p style="color: rgba(255,255,255,0.85); margin: 4px 0 0 0; font-size: 14px; font-family: 'Cairo', Arial, sans-serif;">برامج تغذية رقمية</p>
        </td>
      </tr>
    </table>
  </div>
`;

/**
 * Common email footer with logo - compatible with major email clients
 */
const getEmailFooter = () => `
  <div class="footer" style="background: #f3f4f6; padding: 30px; text-align: center; font-size: 14px; color: #6b7280; font-family: 'Cairo', Arial, sans-serif;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0">
      <tr>
        <td align="center">
          <img 
            src="${getLogoUrl()}" 
            alt="رشيقة" 
            width="40" 
            height="40" 
            style="display: block; margin: 0 auto 12px auto; border-radius: 8px; opacity: 0.8;"
          />
          <p style="margin: 0 0 8px 0; color: #374151; font-weight: 600;">رشيقة - رحلتك نحو جسم رشيق تبدأ هنا</p>
          <p style="margin: 0; color: #9ca3af; font-size: 12px;">© ${new Date().getFullYear()} رشيقة. جميع الحقوق محفوظة.</p>
        </td>
      </tr>
    </table>
  </div>
`;

interface EmailData {
  to: string;
  subject: string;
  html: string;
}

/**
 * Send an email using SMTP if configured, otherwise Resend
 */
export async function sendEmail({ to, subject, html }: EmailData): Promise<{ success: boolean; error?: string }> {
  const from = process.env.FROM_EMAIL || 'Rasheqa <info@rasheqa.shop>';

  // Prefer SMTP if configured
  if (isSmtpConfigured()) {
    try {
      await sendSmtpEmail({ from, to, subject, html });
      return { success: true };
    } catch (err) {
      console.error('SMTP email send failed:', err);
      return { success: false, error: 'Failed to send email via SMTP' };
    }
  }

  // Fallback to Resend
  try {
    const { error } = await resend.emails.send({
      from,
      to,
      subject,
      html,
    });

    if (error) {
      console.error('Email error:', error);
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    console.error('Email send failed:', err);
    return { success: false, error: 'Failed to send email' };
  }
}

/**
 * Send order confirmation email
 */
export async function sendOrderConfirmation(
  email: string,
  orderData: {
    orderNumber: string;
    productName: string;
    amount: number;
    currency: string;
    customerName: string;
  }
): Promise<{ success: boolean; error?: string }> {
  const html = `
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    body { font-family: 'Cairo', Arial, sans-serif; background: #f3f4f6; padding: 20px; direction: rtl; margin: 0; -webkit-font-smoothing: antialiased; }
    .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); }
    .content { padding: 30px; }
    .order-box { background: #f0f9ff; border: 1px solid #286CAF; border-radius: 8px; padding: 20px; margin: 20px 0; }
    .order-detail { display: flex; justify-content: space-between; margin: 10px 0; }
    .label { color: #6b7280; }
    .value { font-weight: 600; color: #1f2937; }
    .whatsapp { background: #25D366; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; display: inline-block; margin-top: 15px; font-weight: 600; }
    .whatsapp:hover { background: #20bd5a; }
    @media only screen and (max-width: 600px) {
      .container { border-radius: 0; }
      .content { padding: 20px; }
    }
  </style>
</head>
<body>
  <div class="container">
    ${getEmailHeader()}
    <div class="content">
      <h2 style="color: #1f2937; margin-top: 0;">✅ تم استلام طلبك بنجاح!</h2>
      <p style="color: #4b5563;">مرحباً ${orderData.customerName}،</p>
      <p style="color: #4b5563;">شكراً لثقتك بنا! تم استلام طلبك بنجاح.</p>
      <p style="color: #4b5563;"><strong>الدفع بالبطاقة:</strong> سيتم إرسال رابط الوصول تلقائياً على بريدك الإلكتروني فور اكتمال الدفع.</p>
      <p style="color: #4b5563;"><strong>InstaPay:</strong> أرسل إيصال الدفع على واتساب لاستلام رابط الوصول.</p>
      
      <div class="order-box">
        <table width="100%" border="0" cellspacing="0" cellpadding="8">
          <tr>
            <td style="color: #6b7280;">رقم الطلب:</td>
            <td style="font-weight: 600; color: #1f2937; text-align: left;">${orderData.orderNumber}</td>
          </tr>
          <tr>
            <td style="color: #6b7280;">المنتج:</td>
            <td style="font-weight: 600; color: #1f2937; text-align: left;">${orderData.productName}</td>
          </tr>
          <tr>
            <td style="color: #6b7280;">المبلغ:</td>
            <td style="font-weight: 600; color: #286CAF; text-align: left;">${orderData.amount} ${orderData.currency}</td>
          </tr>
        </table>
      </div>
      
      <p style="color: #4b5563;">للتواصل معنا أو إرسال إيصال الدفع:</p>
      <div style="text-align: center;">
        <a href="https://wa.me/${process.env.WHATSAPP_NUMBER?.replace('+', '')}" class="whatsapp">
          📱 تواصل عبر واتساب
        </a>
      </div>
    </div>
    ${getEmailFooter()}
  </div>
</body>
</html>
  `;

  return sendEmail({
    to: email,
    subject: `✅ تم استلام طلبك - ${orderData.orderNumber}`,
    html,
  });
}

/**
 * Send secure access link email
 */
export async function sendAccessLinkEmail(
  email: string,
  data: {
    customerName: string;
    productName: string;
    accessLink: string;
    expiresInDays: number;
  }
): Promise<{ success: boolean; error?: string }> {
  const html = `
<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    body { font-family: 'Cairo', Arial, sans-serif; background: #f3f4f6; padding: 20px; direction: rtl; margin: 0; -webkit-font-smoothing: antialiased; }
    .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05); }
    .content { padding: 30px; }
    .access-btn { background: #7DD6A5; color: white; padding: 15px 30px; border-radius: 8px; text-decoration: none; display: inline-block; margin: 20px 0; font-weight: 600; font-size: 18px; }
    .access-btn:hover { background: #6bc794; }
    .warning-box { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 15px; margin: 20px 0; }
    .warning-box h4 { color: #b45309; margin-top: 0; }
    .warning-box ul { color: #92400e; margin: 0; padding-right: 20px; }
    @media only screen and (max-width: 600px) {
      .container { border-radius: 0; }
      .content { padding: 20px; }
      .access-btn { padding: 12px 24px; font-size: 16px; }
    }
  </style>
</head>
<body>
  <div class="container">
    ${getEmailHeader()}
    <div class="content">
      <h2 style="color: #1f2937; margin-top: 0;">🎉 رابط الوصول الآمن جاهز!</h2>
      <p style="color: #4b5563;">مرحباً ${data.customerName}،</p>
      <p style="color: #4b5563;">تم تأكيد دفعتك بنجاح! إليك رابط الوصول إلى <strong>${data.productName}</strong>:</p>
      
      <div style="text-align: center; margin: 30px 0;">
        <a href="${data.accessLink}" class="access-btn" style="background: #7DD6A5; color: white; padding: 15px 30px; border-radius: 8px; text-decoration: none; display: inline-block; font-weight: 600; font-size: 18px;">
          🔒 افتح المحتوى الآن
        </a>
      </div>
      
      <div class="warning-box" style="background: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 15px; margin: 20px 0;">
        <h4 style="color: #b45309; margin-top: 0;">⚠️ تنبيه أمني مهم:</h4>
        <ul style="color: #92400e; margin: 0; padding-right: 20px;">
          <li>هذا الرابط يعمل فقط على جهازك الحالي</li>
          <li>لا يمكن مشاركته أو إعادة إرساله</li>
          <li>افتحه على الجهاز الذي ستستخدمه للمشاهدة</li>
          <li>صالح لمدة ${data.expiresInDays} يوم</li>
          <li>محمي من التحميل والنسخ والطباعة</li>
        </ul>
      </div>
      
      <p style="color: #4b5563;"><strong>طريقة الاستخدام:</strong></p>
      <ol style="color: #4b5563;">
        <li>افتح الرابط على جهازك (موبايل أو كمبيوتر)</li>
        <li>سيتم ربط الرابط بجهازك تلقائياً</li>
        <li>يمكنك المشاهدة في أي وقت من نفس الجهاز</li>
      </ol>
      
      <p style="color: #4b5563;">شكراً لثقتك بنا! 🙏</p>
    </div>
    ${getEmailFooter()}
  </div>
</body>
</html>
  `;

  return sendEmail({
    to: email,
    subject: `🎉 رابط الوصول الآمن - ${data.productName}`,
    html,
  });
}

export default resend;
