'use client'
// src/components/analytics/GoogleAnalytics.tsx
// Google Tag Manager (GTM) loader, gated behind cookie consent.
// GA4 is configured inside the GTM container (GTM-TS9DKPSM), so no G- id
// is needed here — the gtag() shim below forwards all analytics.* events
// into the GTM dataLayer where GA4 tags pick them up.
import { useSyncExternalStore } from 'react'
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID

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

  if (!allowed || !GTM_ID) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtm-gtag-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        window.gtag = function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      `}</Script>
      <RouteChangeTracker />
    </>
  )
}

// App Router client-side navigations don't reload the page, so push a
// page_view event on every pathname change. In GTM, create a GA4 event tag
// (or the built-in "Page View" trigger) keyed on the 'page_view' event.
function RouteChangeTracker() {
  const pathname = usePathname()

  useEffect(() => {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'page_view', { page_path: pathname })
    }
  }, [pathname])

  return null
}
