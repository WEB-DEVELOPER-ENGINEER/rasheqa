'use client';

import dynamic from 'next/dynamic';

// Dynamic import with ssr: false for StickyActionBar
const StickyActionBar = dynamic(() => import('@/components/StickyActionBar'), {
    ssr: false,
    loading: () => null,
});

/**
 * Client wrapper for StickyActionBar
 * 
 * In Next.js 16, ssr: false is not allowed in Server Components,
 * so we need to use a client component wrapper.
 */
export default function StickyActionBarWrapper() {
    return <StickyActionBar />;
}
