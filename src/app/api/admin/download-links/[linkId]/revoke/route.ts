import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { auth } from '@/lib/auth';

interface RouteParams {
  params: Promise<{ linkId: string }>;
}

export async function POST(request: NextRequest, { params }: RouteParams) {
  try {
    const session = await auth();
    
    if (!session) {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 401 });
    }

    const { linkId } = await params;

    const link = await prisma.downloadLink.findUnique({
      where: { id: linkId },
    });

    if (!link) {
      return NextResponse.json({ error: 'الرابط غير موجود' }, { status: 404 });
    }

    // Revoke the link
    await prisma.downloadLink.update({
      where: { id: linkId },
      data: {
        isActive: false,
      },
    });

    // Log analytics
    await prisma.analyticsEvent.create({
      data: {
        eventType: 'DOWNLOAD_LINK_REVOKED',
        eventProperties: {
          linkId: link.id,
          orderId: link.orderId,
          revokedBy: session.user?.email,
        },
      },
    }).catch(console.error);

    return NextResponse.json({
      success: true,
      message: 'تم إلغاء الرابط',
    });
  } catch (error) {
    console.error('Error revoking link:', error);
    return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
  }
}
