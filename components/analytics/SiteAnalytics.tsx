"use client"

import { Suspense, useEffect, useRef } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { GoogleAnalytics, sendGAEvent } from "@next/third-parties/google"
import { GA_MEASUREMENT_ID, isOrderLink } from "@/lib/ga"

/**
 * gtag('config') in GoogleAnalytics already sends the first page_view.
 * Next.js client navigations do not reload the document, and the App Router
 * calls its own history.pushState reference, so gtag's history listener
 * misses them. Send a page_view on each later route change.
 */
function RoutePageViews() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const lastLocation = useRef<string | null>(null)

  useEffect(() => {
    const search = searchParams.toString()
    const pagePath = search ? `${pathname}?${search}` : pathname

    const timeout = window.setTimeout(() => {
      const pageLocation = window.location.href
      if (lastLocation.current === pageLocation) return
      const isFirst = lastLocation.current === null
      const pageReferrer = lastLocation.current ?? document.referrer
      lastLocation.current = pageLocation
      if (isFirst) return

      sendGAEvent("event", "page_view", {
        page_path: pagePath,
        page_location: pageLocation,
        page_title: document.title,
        page_referrer: pageReferrer,
      })
    }, 0)

    return () => window.clearTimeout(timeout)
  }, [pathname, searchParams])

  return null
}

function OrderClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target
      if (!(target instanceof Element)) return
      const anchor = target.closest("a")
      if (!(anchor instanceof HTMLAnchorElement) || !anchor.href) return
      if (!isOrderLink(anchor.href, window.location.origin)) return

      sendGAEvent("event", "click_order", { link_url: anchor.href })
    }

    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])

  return null
}

export function SiteAnalytics() {
  return (
    <>
      <GoogleAnalytics gaId={GA_MEASUREMENT_ID} />
      <Suspense fallback={null}>
        <RoutePageViews />
      </Suspense>
      <OrderClickTracker />
    </>
  )
}
