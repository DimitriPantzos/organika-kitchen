import type { Metadata } from "next"
import { Poppins, Plus_Jakarta_Sans, Caveat } from "next/font/google"
import { Toaster } from "sonner"
import { SiteAnalytics } from "@/components/analytics/SiteAnalytics"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { JsonLd } from "@/components/seo/JsonLd"
import { BRAND, SOCIAL } from "@/lib/locations"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
})

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-script",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.url),
  title: {
    default: "Organika Kitchen | Vegan, Plant-Based & Organic Restaurant in Southport CT",
    template: "%s | Organika Kitchen",
  },
  description: BRAND.description,
  keywords: [
    "plant-based restaurant Southport CT",
    "organic restaurant Fairfield County",
    "vegan food Southport CT",
    "plant-based burgers",
    "acai bowls Southport",
    "organic smoothies CT",
    "grab and go Southport",
    "healthy food near me",
    "plant-based catering CT",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: BRAND.name,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${jakartaSans.variable} ${caveat.variable}`}>
      <body className="min-h-screen antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var ymd=new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());if(ymd>"2026-12-25"){document.documentElement.setAttribute("data-holiday-hours","expired");}}catch(e){}})();`,
          }}
        />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: BRAND.name,
            url: BRAND.url,
            description: BRAND.description,
            sameAs: [SOCIAL.instagram, SOCIAL.facebook],
            contactPoint: [
              {
                "@type": "ContactPoint",
                telephone: "+12039551500",
                contactType: "customer service",
                areaServed: "US",
                availableLanguage: "English",
              },
            ],
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster position="bottom-right" richColors />
        <SiteAnalytics />
      </body>
    </html>
  )
}
