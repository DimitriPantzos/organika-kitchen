import type { Metadata } from "next"
import Link from "next/link"
import { Leaf, Heart, Clock, Sprout, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema"
import { RestaurantJsonLd } from "@/components/seo/RestaurantJsonLd"
import { BRAND, LOCATION } from "@/lib/locations"
import { HoursExtras } from "@/components/brand/HolidayHours"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "About Our Organic, Plant-Based Restaurant in Southport CT",
  description:
    "Learn about Organika Kitchen, an organic, 100% plant-based restaurant on Post Road in Southport, CT. Pure, wholesome food made with intention since 2016.",
  path: "/about",
})

const DIFFERENTIATORS = [
  {
    icon: Leaf,
    title: "100% Plant-Based",
    color: "bg-garden-500",
    description:
      "Every item on our menu is entirely plant-based. No refined sugars, no processed oils -- just wholesome, natural ingredients.",
  },
  {
    icon: Sprout,
    title: "Locally Sourced",
    color: "bg-sunrise-500",
    description:
      "We source all organic and organic-by-nature goods. From our house-made dressings to our baked goods, quality is non-negotiable.",
  },
  {
    icon: Heart,
    title: "Made with Love",
    color: "bg-berry-400",
    description:
      "Handcrafted smoothies, plant burgers, acai bowls, and grab-and-go meals prepared fresh daily with care and purpose.",
  },
  {
    icon: Clock,
    title: "Grab & Go Ready",
    color: "bg-ocean-500",
    description:
      "Busy day? Our extensive grab-and-go selection has you covered with overnight oats, fresh juices, salads, and ready-to-eat meals.",
  },
]

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "About", href: "/about" }]} />
      <RestaurantJsonLd />

      <section className="bg-charcoal-800 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-berry-300">
            {BRAND.tagline}
          </p>
          <h1 className="mt-3 text-4xl text-white sm:text-5xl">
            About Organika Kitchen
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/70">
            {BRAND.description}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-script text-2xl text-berry-500">Because We Kale</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">What Makes Us Different</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Pure, organic, plant-based goodness since 2016
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {DIFFERENTIATORS.map((item) => (
              <div key={item.title} className="text-center">
                <div
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${item.color} shadow-sm`}
                >
                  <item.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-cream-base">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="font-script text-xl text-berry-500">Come visit</p>
          <h2 className="mt-1 text-3xl sm:text-4xl">Southport</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Located on Post Road in Southport, we&apos;re your neighborhood
            destination for clean, plant-based eating.
          </p>
          <div className="mt-6 space-y-3 text-muted-foreground">
            <p className="flex items-start gap-2">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-berry-500" />
              <a
                href={LOCATION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                {LOCATION.address}
                <br />
                {LOCATION.city}, {LOCATION.state} {LOCATION.zip}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-berry-500" />
              <a
                href={`tel:${LOCATION.phone}`}
                className="font-semibold text-berry-500 hover:text-berry-400"
              >
                {LOCATION.phoneFormatted}
              </a>
            </p>
            <div>
              <p>Mon&ndash;Sat 8:00 AM &ndash; 7:00 PM | Sun 8:00 AM &ndash; 5:00 PM</p>
              <HoursExtras />
            </div>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild className="bg-berry-500 hover:bg-berry-400">
              <Link href="/menu">View Menu</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
