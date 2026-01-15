"use client";
import { useEffect } from 'react';
import analytics from '@/lib/analytics';

export default function TrackProductView({ id, name, price }: { id: string; name?: string; price?: number }) {
  useEffect(() => {
    analytics.pageView(name || document.title);
    analytics.viewContent({ id, name, price });
  }, [id, name, price]);

  return null;
}
