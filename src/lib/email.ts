import { Resend } from 'resend';
import { isSmtpConfigured, sendSmtpEmail } from './smtp';

const resend = new Resend(process.env.RESEND_API_KEY);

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
  <style>
    body { font-family: 'Cairo', Arial, sans-serif; background: #f3f4f6; padding: 20px; direction: rtl; }
    .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; }
    .header { background: linear-gradient(90deg, #286CAF 0%, #7DD6A5 100%); padding: 30px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 24px; }
    .content { padding: 30px; }
    .order-box { background: #f0f9ff; border: 1px solid #286CAF; border-radius: 8px; padding: 20px; margin: 20px 0; }
    .order-detail { display: flex; justify-content: space-between; margin: 10px 0; }
    .label { color: #6b7280; }
    .value { font-weight: 600; color: #1f2937; }
    .footer { background: #f3f4f6; padding: 20px; text-align: center; font-size: 14px; color: #6b7280; }
    .whatsapp { background: #25D366; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; display: inline-block; margin-top: 15px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>رشيقة</h1>
    </div>
    <div class="content">
      <h2>✅ تم استلام طلبك بنجاح!</h2>
      <p>مرحباً ${orderData.customerName}،</p>
      <p>شكراً لثقتك بنا! تم استلام طلبك بنجاح.</p>
      <p><strong>الدفع بالبطاقة:</strong> سيتم إرسال رابط الوصول تلقائياً على بريدك الإلكتروني فور اكتمال الدفع.</p>
      <p><strong>InstaPay:</strong> أرسل إيصال الدفع على واتساب لاستلام رابط الوصول.</p>
      
      <div class="order-box">
        <div class="order-detail">
          <span class="label">رقم الطلب:</span>
          <span class="value">${orderData.orderNumber}</span>
        </div>
        <div class="order-detail">
          <span class="label">المنتج:</span>
          <span class="value">${orderData.productName}</span>
        </div>
        <div class="order-detail">
          <span class="label">المبلغ:</span>
          <span class="value">${orderData.amount} ${orderData.currency}</span>
        </div>
      </div>
      
      <p>للتواصل معنا أو إرسال إيصال الدفع:</p>
      <a href="https://wa.me/${process.env.WHATSAPP_NUMBER?.replace('+', '')}" class="whatsapp">
        📱 تواصل عبر واتساب
      </a>
    </div>
    <div class="footer">
      <p>رشيقة - رحلتك نحو جسم رشيق تبدأ هنا</p>
      <p>© 2026 رشيقة. جميع الحقوق محفوظة.</p>
    </div>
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
  <style>
    body { font-family: 'Cairo', Arial, sans-serif; background: #f3f4f6; padding: 20px; direction: rtl; }
    .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; }
    .header { background: linear-gradient(90deg, #286CAF 0%, #7DD6A5 100%); padding: 30px; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 24px; }
    .content { padding: 30px; }
    .access-btn { background: #7DD6A5; color: white; padding: 15px 30px; border-radius: 8px; text-decoration: none; display: inline-block; margin: 20px 0; font-weight: 600; font-size: 18px; }
    .warning-box { background: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 15px; margin: 20px 0; }
    .warning-box h4 { color: #b45309; margin-top: 0; }
    .warning-box ul { color: #92400e; margin: 0; padding-right: 20px; }
    .footer { background: #f3f4f6; padding: 20px; text-align: center; font-size: 14px; color: #6b7280; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>رشيقة</h1>
    </div>
    <div class="content">
      <h2>🎉 رابط الوصول الآمن جاهز!</h2>
      <p>مرحباً ${data.customerName}،</p>
      <p>تم تأكيد دفعتك بنجاح! إليك رابط الوصول إلى <strong>${data.productName}</strong>:</p>
      
      <div style="text-align: center;">
        <a href="${data.accessLink}" class="access-btn">
          🔒 افتح المحتوى الآن
        </a>
      </div>
      
      <div class="warning-box">
        <h4>⚠️ تنبيه أمني مهم:</h4>
        <ul>
          <li>هذا الرابط يعمل فقط على جهازك الحالي</li>
          <li>لا يمكن مشاركته أو إعادة إرساله</li>
          <li>افتحه على الجهاز الذي ستستخدمه للمشاهدة</li>
          <li>صالح لمدة ${data.expiresInDays} يوم</li>
          <li>محمي من التحميل والنسخ والطباعة</li>
        </ul>
      </div>
      
      <p><strong>طريقة الاستخدام:</strong></p>
      <ol>
        <li>افتح الرابط على جهازك (موبايل أو كمبيوتر)</li>
        <li>سيتم ربط الرابط بجهازك تلقائياً</li>
        <li>يمكنك المشاهدة في أي وقت من نفس الجهاز</li>
      </ol>
      
      <p>شكراً لثقتك بنا! 🙏</p>
    </div>
    <div class="footer">
      <p>للدعم: واتساب ${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}</p>
      <p>© 2026 رشيقة. جميع الحقوق محفوظة.</p>
    </div>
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
