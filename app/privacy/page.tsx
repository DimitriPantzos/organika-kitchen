import type { Metadata } from "next"
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema"
import { BRAND, LOCATION } from "@/lib/locations"
import { pageMetadata } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How the Organika Kitchen website handles contact and catering inquiries, Google Analytics, and online orders placed with a third party.",
  path: "/privacy",
})

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Privacy Policy", href: "/privacy" }]} />

      <section className="bg-charcoal-800 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl text-white sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 max-w-xl text-lg text-white/70">
            How {BRAND.name} handles information on {BRAND.url}.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="mx-auto max-w-3xl space-y-10 px-4 text-muted-foreground sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl text-foreground">Who we are</h2>
            <p className="mt-3 leading-relaxed">
              {BRAND.name} is a plant-based restaurant at {LOCATION.address},{" "}
              {LOCATION.city}, {LOCATION.state} {LOCATION.zip}. This policy
              covers this website only.
            </p>
          </div>

          <div>
            <h2 className="text-2xl text-foreground">Forms</h2>
            <p className="mt-3 leading-relaxed">
              The contact form collects your name, email address, subject, and
              message. The catering form collects your name, email address,
              event date, guest count, and, if you include them, a phone number
              and extra details. We use what you send to reply to your question
              or catering inquiry. Submissions are emailed to{" "}
              <a
                href={`mailto:${BRAND.email}`}
                className="font-semibold text-berry-500 hover:text-berry-400"
              >
                {BRAND.email}
              </a>
              . We do not sell this information.
            </p>
          </div>

          <div>
            <h2 className="text-2xl text-foreground">Analytics</h2>
            <p className="mt-3 leading-relaxed">
              This website uses Google Analytics to understand visits, such as
              which pages are opened and how people arrive. Google Analytics may
              use cookies and collect browser, device, and general location
              information. How Google uses that data is described in{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-berry-500 hover:text-berry-400"
              >
                Google&apos;s privacy policy
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-2xl text-foreground">Online ordering</h2>
            <p className="mt-3 leading-relaxed">
              Online orders are placed with Toast, a third party, at{" "}
              <a
                href={LOCATION.orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-berry-500 hover:text-berry-400"
              >
                {LOCATION.orderUrl}
              </a>
              . Toast handles the order, including payment details, under its
              own privacy policy. This website does not store your payment
              information.
            </p>
          </div>

          <div>
            <h2 className="text-2xl text-foreground">Contact</h2>
            <p className="mt-3 leading-relaxed">
              Questions about this policy can be sent to{" "}
              <a
                href={`mailto:${BRAND.email}`}
                className="font-semibold text-berry-500 hover:text-berry-400"
              >
                {BRAND.email}
              </a>{" "}
              or{" "}
              <a
                href={`tel:${LOCATION.phone}`}
                className="font-semibold text-berry-500 hover:text-berry-400"
              >
                {LOCATION.phoneFormatted}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
