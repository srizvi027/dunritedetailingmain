import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions for using the Dun-Rite Detailing & Coatings website and services.",
  alternates: { canonical: "/terms-and-conditions" },
};

const SECTIONS = [
  {
    title: "Agreement",
    paragraphs: [
      "By using this website, requesting a quote, scheduling a service or receiving services from Dun-Rite, you agree to these Terms & Conditions.",
      "If you do not agree, please do not use the website or submit a service request.",
    ],
  },
  {
    title: "Services and estimates",
    paragraphs: [
      "Dun-Rite provides mobile and in-shop detailing, paint correction, ceramic coatings and related vehicle or marine care services.",
      "Website prices, if shown, are starting points or estimates and may change based on vehicle size, condition, access, contamination, package selection and availability. A final scope and price should be confirmed before work begins.",
    ],
  },
  {
    title: "Appointments",
    paragraphs: [
      "Submitting a quote or appointment request does not itself confirm an appointment or guaranteed availability. An appointment is confirmed only when Dun-Rite communicates confirmation directly.",
      "Please provide accurate vehicle, location and service information. Additional time or fees may be required if the on-site condition differs materially from the information provided.",
    ],
  },
  {
    title: "Mobile service access",
    paragraphs: [
      "The customer is responsible for safe, reasonable access to the vehicle and the requested work area. This includes adequate space, access to any agreed utilities and compliance with property or marina rules.",
      "Dun-Rite may reschedule or stop service when conditions are unsafe, materially different from the agreed scope or likely to damage the vehicle or property.",
    ],
  },
  {
    title: "Vehicle condition",
    paragraphs: [
      "Customers must disclose known damage, defects, fragile materials, aftermarket work, prior repairs and concerns that could affect a service or inspection.",
      "Detailing may reveal or highlight pre-existing defects. Paint correction, coating and restoration results vary based on paint condition and are not guaranteed to remove every defect or return every surface to factory-new condition.",
    ],
  },
  {
    title: "Cancellation and changes",
    paragraphs: [
      "Please notify Dun-Rite as soon as possible if you need to cancel or reschedule. Cancellation, rescheduling and late-arrival terms may be stated in a booking confirmation or service agreement.",
      "Dun-Rite may change or cancel an appointment due to weather, unsafe conditions, equipment failure or other circumstances outside reasonable control.",
    ],
  },
  {
    title: "Payment",
    paragraphs: [
      "Payment terms, accepted payment methods and any required deposit will be communicated before or at the time of service.",
      "Any refunds or additional charges depend on the confirmed service scope and applicable law. Unauthorized or disputed charges should be reported promptly.",
    ],
  },
  {
    title: "Website use",
    paragraphs: [
      "You agree not to misuse the website, interfere with its operation, attempt unauthorized access or submit unlawful, harmful or misleading content.",
      "The website and its content are provided for general information. We work to keep information accurate, but we do not promise that every detail is complete or always current.",
    ],
  },
  {
    title: "Limitation of liability",
    paragraphs: [
      "To the fullest extent permitted by law, Dun-Rite is not liable for indirect, incidental or consequential losses arising from use of the website or from services not caused by Dun-Rite's breach of duty.",
      "Nothing in these terms limits liability that cannot legally be limited. Specific service warranties or limitations, if any, are provided separately in writing.",
    ],
  },
  {
    title: "Changes to these terms",
    paragraphs: [
      "We may update these Terms & Conditions to reflect changes to the website or business practices. The effective date above identifies the latest revision.",
      "Continued use of the website after an update means you accept the revised terms.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & conditions."
        accentFrom={1}
        text="The terms that apply to our website and detailing services."
      />
      <section className="bg-black pb-28 pt-16 sm:pb-40 sm:pt-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <p className="text-sm text-steel">Effective date: December 21, 2026</p>
            <p className="mt-6 text-lg leading-relaxed text-silver">
              These Terms &amp; Conditions govern use of the {SITE.name} website and the services offered
              by {SITE.legalName} (&quot;Dun-Rite,&quot; &quot;we,&quot; &quot;us&quot; or &quot;our&quot;).
            </p>
          </Reveal>

          <div className="mt-14 border-t border-white/10">
            {SECTIONS.map((section, index) => (
              <Reveal key={section.title} delay={index * 0.02}>
                <section className="grid gap-5 border-b border-white/10 py-10 sm:grid-cols-[11rem_1fr] sm:gap-10">
                  <h2 className="font-display text-sm font-extrabold uppercase leading-relaxed text-pink">
                    {section.title}
                  </h2>
                  <div className="space-y-4 leading-relaxed text-silver">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <section className="mt-14 border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <h2 className="font-display text-lg font-extrabold uppercase">Questions</h2>
              <p className="mt-4 leading-relaxed text-silver">
                Contact Dun-Rite at{" "}
                <a href={`tel:${SITE.tel}`} className="u-link text-white">{SITE.phone}</a>,{" "}
                <a href={`mailto:${SITE.email}`} className="u-link break-all text-white">{SITE.email}</a>, or through our{" "}
                <Link href="/contact" className="u-link text-white">contact page</Link>.
              </p>
            </section>
          </Reveal>
        </div>
      </section>
    </>
  );
}
