import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Mobile Detailing Service Areas in Myrtle Beach, SC",
  description:
    "See Dun-Rite's mobile detailing service areas across Myrtle Beach and the Grand Strand, including North Myrtle Beach, Conway, Socastee and Surfside Beach. Contact us to confirm availability.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow="Mobile service areas"
        title="Mobile Detailing Across the Grand Strand."
        text="Dun-Rite brings mobile detailing to homes and workplaces across our approved service area. Contact us to confirm availability for your location before booking."
      />
      <section className="bg-black py-20 sm:py-28">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <h2 className="font-display text-[clamp(1.7rem,4vw,3.5rem)] font-extrabold uppercase tracking-tight">
            Approved service areas
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SITE.areas.map((area) => (
              <li key={area} className="border border-white/10 bg-white/[0.03] p-6 text-lg font-semibold">
                {area}, SC
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl leading-relaxed text-silver">
            Mobile availability depends on the service and appointment location. Dun-Rite also
            performs selected protection work in its studio; ask the team which setting is right
            for your vehicle. We serve customers             in these communities and do not claim a public office
            in each one.
          </p>
          <Link href="/get-a-quote" className="btn btn-pink mt-8">
            Check service availability
          </Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
