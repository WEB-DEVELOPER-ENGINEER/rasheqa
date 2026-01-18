import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { prisma } from '@/lib/db';
import ProtectedPdfViewer from './ProtectedPdfViewer';
import TrackPageView from '@/components/TrackPageView';
import { headers } from 'next/headers';

interface ViewPageProps {
  params: Promise<{ token: string }>;
}

export const metadata: Metadata = {
  title: 'عرض المحتوى | رشيقة',
  description: 'محتوى محمي - للمشاهدة فقط',
  robots: 'noindex, nofollow',
};

async function getDownloadLink(token: string) {
  try {
    const link = await prisma.downloadLink.findUnique({
      where: { secureToken: token },
      include: {
        order: {
          include: {
            product: true,
          },
        },
      },
    });
    return link;
  } catch (error) {
    console.error('Error fetching download link:', error);
    return null;
  }
}

export default async function ViewPage({ params }: ViewPageProps) {
  const { token } = await params;
  const link = await getDownloadLink(token);

  // Validate link exists
  if (!link) {
    notFound();
  }

  // Check if link is expired
  if (link.expiresAt && new Date(link.expiresAt) < new Date()) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4" dir="rtl">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <Image
              src="/logo.webp"
              alt="رشيقة"
              width={64}
              height={64}
              className="rounded-xl"
            />
          </div>
          <div className="text-5xl mb-4">⏰</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            انتهت صلاحية الرابط
          </h1>
          <p className="text-gray-600 mb-6">
            عذراً، لقد انتهت صلاحية رابط الوصول الخاص بك. يرجى التواصل مع الدعم للحصول على رابط جديد.
          </p>
          <a
            href={`https://wa.me/${process.env.WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، أحتاج رابط وصول جديد')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold"
          >
            تواصل مع الدعم
          </a>
        </div>
      </div>
    );
  }

  // Check if link is deactivated
  if (!link.isActive) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4" dir="rtl">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <Image
              src="/logo.webp"
              alt="رشيقة"
              width={64}
              height={64}
              className="rounded-xl"
            />
          </div>
          <div className="text-5xl mb-4">🚫</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            تم إلغاء الرابط
          </h1>
          <p className="text-gray-600 mb-6">
            عذراً، تم إلغاء رابط الوصول هذا. إذا كنت تعتقد أن هذا خطأ، يرجى التواصل مع الدعم.
          </p>
          <a
            href={`https://wa.me/${process.env.WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، لدي مشكلة مع رابط الوصول')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold"
          >
            تواصل مع الدعم
          </a>
        </div>
      </div>
    );
  }

  // Get user agent for device fingerprint tracking
  const headersList = await headers();
  const userAgent = headersList.get('user-agent') || '';

  // Get the PDF URL from the product
  const pdfFilePath = link.order.product.pdfFilePath;

  if (!pdfFilePath) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4" dir="rtl">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="flex justify-center mb-4">
            <Image
              src="/logo.webp"
              alt="رشيقة"
              width={64}
              height={64}
              className="rounded-xl"
            />
          </div>
          <div className="text-5xl mb-4">📄</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            المحتوى غير متاح
          </h1>
          <p className="text-gray-600 mb-6">
            عذراً، المحتوى غير متاح حالياً. يرجى التواصل مع الدعم.
          </p>
          <a
            href={`https://wa.me/${process.env.WHATSAPP_NUMBER}?text=${encodeURIComponent('السلام عليكم، المحتوى غير متاح')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25D366] text-white px-6 py-3 rounded-xl font-bold"
          >
            تواصل مع الدعم
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <TrackPageView 
        pageName={`عرض المحتوى - ${link.order.product.nameAr}`}
        pageType="content_view" 
        additionalData={{ 
          product_id: link.order.product.id,
          product_name: link.order.product.nameAr,
          order_id: link.order.id,
          order_number: link.order.orderNumber,
          content_type: 'digital_product',
          access_method: 'secure_token',
        }}
      />
      <ProtectedPdfViewer
        token={token}
        productName={link.order.product.nameAr}
        customerName={link.order.customerName}
        deviceFingerprintHash={link.deviceFingerprintHash}
        userAgent={userAgent}
      />
    </>
  );
}
