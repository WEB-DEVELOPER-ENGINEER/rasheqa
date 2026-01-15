import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import type { Prisma } from '@prisma/client';

interface AnalyticsLogBody {
  eventType: string;
  eventProperties?: Prisma.InputJsonValue;
  sessionId?: string;
}

/**
 * POST /api/analytics/log
 * Logs analytics events from the client.
 * Used for security monitoring and user behavior tracking.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as AnalyticsLogBody;

    if (!body.eventType) {
      return NextResponse.json({ error: 'Event type required' }, { status: 400 });
    }

    // Get device context
    const userAgent = request.headers.get('user-agent') || undefined;

    await prisma.analyticsEvent.create({
      data: {
        eventType: body.eventType,
        eventProperties: body.eventProperties || {},
        sessionId: body.sessionId,
        browser: userAgent ? extractBrowser(userAgent) : undefined,
        os: userAgent ? extractOS(userAgent) : undefined,
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Analytics log error:', error);
    // Don't fail the request for analytics errors
    return NextResponse.json({ success: false });
  }
}

function extractBrowser(userAgent: string): string | undefined {
  if (userAgent.includes('Chrome')) return 'Chrome';
  if (userAgent.includes('Firefox')) return 'Firefox';
  if (userAgent.includes('Safari')) return 'Safari';
  if (userAgent.includes('Edge')) return 'Edge';
  if (userAgent.includes('Opera')) return 'Opera';
  return undefined;
}

function extractOS(userAgent: string): string | undefined {
  if (userAgent.includes('Windows')) return 'Windows';
  if (userAgent.includes('Mac')) return 'macOS';
  if (userAgent.includes('Linux')) return 'Linux';
  if (userAgent.includes('Android')) return 'Android';
  if (userAgent.includes('iPhone') || userAgent.includes('iPad')) return 'iOS';
  return undefined;
}
