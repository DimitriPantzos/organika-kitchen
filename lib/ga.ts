import { LOCATION } from "@/lib/locations"

/** GA4 measurement ID. Env override, otherwise the Organika property. */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_ID?.trim() || "G-H5F42DJ16V"

/**
 * Hosts for Toast and common delivery apps. A click on any of these,
 * or on this site's order page / configured order URL, is `click_order`.
 */
const ORDERING_HOSTS = [
  "toasttab.com",
  "order.online",
  "doordash.com",
  "ubereats.com",
  "grubhub.com",
  "postmates.com",
  "seamless.com",
  "trycaviar.com",
  "caviar.com",
  "chownow.com",
  "slicelife.com",
  "eatstreet.com",
  "skipthedishes.com",
  "delivery.com",
]

function hostnameMatches(hostname: string, suffix: string): boolean {
  const host = hostname.toLowerCase().replace(/^www\./, "")
  return host === suffix || host.endsWith(`.${suffix}`)
}

function normalizedPath(pathname: string): string {
  return pathname.replace(/\/+$/, "") || "/"
}

/**
 * True for Toast, delivery-app, and on-site order links.
 * `currentOrigin` is the page origin so preview and local hosts count.
 */
export function isOrderLink(href: string, currentOrigin: string): boolean {
  let url: URL
  try {
    url = new URL(href)
  } catch {
    return false
  }

  if (ORDERING_HOSTS.some((host) => hostnameMatches(url.hostname, host))) {
    return true
  }

  try {
    const orderUrl = new URL(LOCATION.orderUrl)
    if (
      url.origin === orderUrl.origin &&
      normalizedPath(url.pathname) === normalizedPath(orderUrl.pathname)
    ) {
      return true
    }
  } catch {
    // Ignore a malformed configured order URL and keep matching hosts.
  }

  if (url.origin === currentOrigin && normalizedPath(url.pathname) === "/order") {
    return true
  }

  return false
}
