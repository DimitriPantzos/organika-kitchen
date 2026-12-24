import { JsonLd } from "./JsonLd"
import { BRAND, LOCATION, SOCIAL } from "@/lib/locations"
import { HOLIDAY_HOURS, to24Hour } from "@/lib/hours"

/** Groups consecutive days that share the same hours into one specification. */
function openingHours() {
  const specs: Array<{ days: string[]; opens: string; closes: string }> = []
  for (const { day, open, close, closed } of LOCATION.hours) {
    if (closed) continue
    const opens = to24Hour(open)
    const closes = to24Hour(close)
    const last = specs[specs.length - 1]
    if (last && last.opens === opens && last.closes === closes) {
      last.days.push(day)
    } else {
      specs.push({ days: [day], opens, closes })
    }
  }
  return specs.map((spec) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: spec.days,
    opens: spec.opens,
    closes: spec.closes,
  }))
}

function specialOpeningHours() {
  return HOLIDAY_HOURS.map((holiday) => ({
    "@type": "OpeningHoursSpecification",
    validFrom: holiday.date,
    validThrough: holiday.date,
    opens: holiday.closed || !holiday.open ? "00:00" : to24Hour(holiday.open),
    closes: holiday.closed || !holiday.close ? "00:00" : to24Hour(holiday.close),
  }))
}

/**
 * The canonical Restaurant entity for Organika Kitchen. Every value is
 * sourced from lib/locations.ts, which is also what the visible pages render.
 */
export function RestaurantJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Restaurant",
        name: BRAND.name,
        description: BRAND.description,
        url: BRAND.url,
        image: [
          `${BRAND.url}/food/taco-bowl-radishes.jpg`,
          `${BRAND.url}/food/acai-bowls-overhead.jpg`,
          `${BRAND.url}/food/plant-burger-fries.jpg`,
        ],
        sameAs: [SOCIAL.instagram, SOCIAL.facebook],
        telephone: `+1${LOCATION.phone}`,
        email: BRAND.email,
        priceRange: "$$",
        servesCuisine: ["Vegan", "Plant-Based", "Organic"],
        address: {
          "@type": "PostalAddress",
          streetAddress: LOCATION.address,
          addressLocality: LOCATION.city,
          addressRegion: LOCATION.state,
          postalCode: LOCATION.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: LOCATION.geo.lat,
          longitude: LOCATION.geo.lng,
        },
        hasMap: LOCATION.googleMapsUrl,
        openingHoursSpecification: openingHours(),
        specialOpeningHoursSpecification: specialOpeningHours(),
        menu: `${BRAND.url}/menu`,
      }}
    />
  )
}
