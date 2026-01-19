'use client';

import dynamic from 'next/dynamic';
import { Toaster } from 'react-hot-toast';

// Dynamic imports for non-critical components with ssr: false
const AnalyticsLoader = dynamic(() => import('@/components/AnalyticsLoader'), {
    ssr: false,
});
const RouteTracker = dynamic(() => import('@/components/RouteTracker'), {
    ssr: false,
});

/**
 * Client-side layout components wrapper
 * 
 * This component wraps all client-only components that require ssr: false.
 * In Next.js 16, ssr: false is not allowed in Server Components,
 * so we need to use a client component wrapper.
 */
export default function LayoutClientComponents() {
    return (
        <>
            <AnalyticsLoader />
            <RouteTracker />
            <Toaster
                position="top-center"
                toastOptions={{
                    duration: 4000,
                    style: {
                        fontFamily: "var(--font-cairo), sans-serif",
                        direction: 'rtl',
                    },
                    ariaProps: {
                        role: 'status',
                        'aria-live': 'polite',
                    },
                }}
            />
        </>
    );
}
