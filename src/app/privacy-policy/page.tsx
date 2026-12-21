import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how Dun-Rite Detailing & Coatings collects, uses and protects information submitted through our website.",
  alternates: { canonical: "/privacy-policy" },
};

const SECTIONS = [
  {
    title: "Information we collect",
    paragraphs: [
      "We collect information you choose to provide through our quote and contact forms, including your name, email address, phone number, vehicle details, requested services and message content.",
      "If you call, email or book an appointment, we may also receive the contact and scheduling information you share through those channels.",
    ],
  },
  {
    title: "How we use information",
    paragraphs: [
      "We use submitted information to respond to questions, prepare estimates, schedule detailing services, communicate about appointments and provide customer support.",
      "When you separately consent to SMS or MMS messages through a website form, we may use your phone number for appointment reminders or marketing messages described by the consent text on that form.",
    ],
  },
  {
    title: "SMS and text messages",
    paragraphs: [
      "SMS consent is optional and is not a condition of purchasing services. Message and data rates may apply, and message frequency varies.",
      "Reply STOP to stop receiving text messages or HELP for help. Consent may be withdrawn at any time by replying STOP or contacting us using the details below.",
      "Mobile contact information and SMS/MMS opt-in information are not sold or shared with third parties or affiliates for their marketing or promotional purposes.",
      "We may use mobile information only for Dun-Rite communications, including appointment coordination, customer service and messages you have separately consented to receive.",
    ],
  },
  {
    title: "Form submissions and service providers",
    paragraphs: [
      "Website form submissions are sent through our quote submission service and may be delivered to a connected form, messaging or automation provider selected by Dun-Rite.",
      "Those providers use your submitted information only as needed to deliver the submission or provide the service we request. We do not sell or rent personal information.",
    ],
  },
  {
    title: "Cookies and website data",
    paragraphs: [
      "Our website may process limited technical information such as browser type, device information, requested pages and approximate network information for hosting, security and normal site operation.",
      "We do not use the submitted quote form to create a public customer profile. Any analytics or tracking technology added in the future should be described by an updated version of this policy.",
    ],
  },
  {
    title: "Sharing and disclosure",
    paragraphs: [
      "We may share information with vendors who support scheduling, communications, website hosting or form delivery, as well as professionals who provide legal, accounting or security services.",
      "We may disclose information when reasonably necessary to comply with law, protect rights or safety, investigate fraud or abuse, or complete a transaction you have requested.",
    ],
  },
  {
    title: "Retention and security",
    paragraphs: [
      "We retain information only for as long as reasonably needed to provide services, maintain business records, resolve disputes and meet legal obligations.",
      "We use reasonable administrative and technical safeguards, but no internet transmission or storage system can be guaranteed to be completely secure.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      "You may request access to, correction of or deletion of your personal information, subject to applicable law and legitimate recordkeeping requirements.",
      "You may choose not to provide optional information, although doing so may limit our ability to respond or provide an estimate.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy policy."
        accentFrom={1}
        text="How Dun-Rite collects, uses and protects information shared with us."
      />
      <section className="bg-black pb-28 pt-16 sm:pb-40 sm:pt-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <p className="text-sm text-steel">Effective date: December 21, 2026</p>
            <p className="mt-6 text-lg leading-relaxed text-silver">
              This Privacy Policy explains how {SITE.legalName} (&quot;Dun-Rite,&quot; &quot;we,&quot;
              &quot;us&quot; or &quot;our&quot;) handles information when you visit{" "}
              <Link href="/" className="u-link text-white">our website</Link>, submit a form or communicate with us.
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
              <h2 className="font-display text-lg font-extrabold uppercase">Privacy questions</h2>
              <p className="mt-4 leading-relaxed text-silver">
                Contact us with privacy or data requests by phone at{" "}
                <a href={`tel:${SITE.tel}`} className="u-link text-white">{SITE.phone}</a>, or by email at{" "}
                <a href={`mailto:${SITE.email}`} className="u-link break-all text-white">{SITE.email}</a>.
              </p>
            </section>
          </Reveal>
        </div>
      </section>
    </>
  );
}
