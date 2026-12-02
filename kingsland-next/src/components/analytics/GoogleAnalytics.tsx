'use client'
// src/components/analytics/GoogleAnalytics.tsx
// GA4 only mounts after the user has consented to analytics cookies.
// The consent value is read via useSyncExternalStore so that the
// kl-consent-changed event (fired by the CookieBanner) re-renders it.
import { useSyncExternalStore } from 'react'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID

function subscribe(onChange: () => void) {
  window.addEventListener('kl-consent-changed', onChange)
  return () => window.removeEventListener('kl-consent-changed', onChange)
}

function analyticsAllowed(): boolean {
  const consent = localStorage.getItem('kl_consent')
  return consent === 'accepted' || consent === 'partial'
}

export function GoogleAnalytics() {
  const allowed = useSyncExternalStore(
    subscribe,
    analyticsAllowed,
    () => false // never load during SSR/hydration — consent is a client decision
  )

  if (!allowed || !GA_ID) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${GA_ID}', { page_path: window.location.pathname });
      `}</Script>
      <RouteChangeTracker gaId={GA_ID} />
    </>
  )
}

// App Router client-side navigations don't reload the page, so the initial
// gtag 'config' page_view would only ever fire once. Send a page_view on
// every pathname change instead.
function RouteChangeTracker({ gaId }: { gaId: string }) {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window.gtag === 'function') {
      window.gtag('config', gaId, { page_path: pathname })
    }
  }, [pathname, gaId])

  return null
}
