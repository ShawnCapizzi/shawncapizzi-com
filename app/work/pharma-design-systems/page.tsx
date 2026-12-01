import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { CaseStudyCarousel } from "@/components/CaseStudyCarousel";
import { BrowserFrame } from "@/components/BrowserFrame";
import { TiltedPhoneFrame } from "@/components/TiltedPhoneFrame";
import Image from "next/image";
import Link from "next/link";
import { caseStudyGraph, pageMetadata } from "@/lib/seo";

const META = {
  path: "/work/pharma-design-systems",
  title: "Pharma Design Systems for 70+ Brands",
  description:
    "Governing 70+ product brands with 3 design systems. $3.5M+ in digital transformation investment, three enterprise design systems serving HCP, DTC, and patient audiences, and an industry-first mobile wallet integration.",
  image: {
    url: "/images/og/pharma-design-systems.jpg",
    width: 1200,
    height: 630,
    alt: "Bringing 70+ pharma brands under one governance model, a case study by Shawn Capizzi",
  },
};

export const metadata = pageMetadata({ ...META, type: "article" });

export default function Page() {
  return (
    <CaseStudyLayout
      structuredData={caseStudyGraph(META)}
      eyebrow="(Case Study)"
      title="Bringing 70+ pharma brands under one governance model"
      subtitle="Three enterprise design systems supporting HCP, DTC, and patient experiences across a regulated pharmaceutical portfolio."
      heroImage="/images/hero/consumer-care-hub-hero-balanced.gif"
      heroImageAlt="Consumer care hub homepage. A new offer to help Americans save."
      metadata={[
        { label: "ENGAGEMENT", value: "Enterprise design system leadership" },
        { label: "YEAR", value: "2024–present" },
        { label: "SCALE", value: "$3.5M+ in digital transformation investment" },
        { label: "SCOPE", value: "70+ brands · 3 systems · HCP · DTC · patient" },
      ]}
      challenge={[
        "More than 70 brands had evolved with separate information architectures, design patterns, and regulatory workflows. The organization needed a scalable approach to digital governance that improved consistency and delivery efficiency while preserving each brand\u2019s therapeutic and creative requirements.",
      ]}
      // The Pfizer metric uses Bloomberg's metric treatment (Shawn's brief,
      // November 30, 2026). The figure is Shawn's estimate from delivery
      // experience, not a measured or audited result: the tilde stays, and
      // it is never restated as savings or ROI.
      insight={{
        variant: "metric",
        metric: "~50%",
        metricSpoken: "About 50%",
        label: "Reduction in UI and creative production time",
        context:
          "Preapproved design-system components, content patterns, and HVA-driven user flows helped teams move from wireframes to final creative with substantially less rework.",
      }}
      contribution={
        <>
          <p>
            <Link
              href="/engagements#leadership"
              className="text-link hover:text-link-hover transition-colors"
            >
              I led design-system architecture and governance across three
              audience-specific systems
            </Link>
            , connecting enterprise strategy with practical execution. That
            architecture was measured against the high-value actions each site
            exists for.
          </p>
          <p>The work centered on three decisions:</p>
          <ul className="point-list">
            <li>
              <strong className="font-semibold text-text-primary">
                Shared architecture:
              </strong>{" "}
              Establish modular components, content patterns, taxonomy, and
              information architecture that could scale across brands while
              supporting their distinct needs.
            </li>
            <li>
              <strong className="font-semibold text-text-primary">
                Governance and adoption:
              </strong>{" "}
              Partner with brand, creative, technology, and medical/regulatory
              stakeholders to establish standards, training, and clear rules
              for adapting the systems.
            </li>
            <li>
              <strong className="font-semibold text-text-primary">
                Patient experience innovation:
              </strong>{" "}
              Extend the infrastructure to support QR-based mobile-wallet
              access to medication savings and patient-support information.
            </li>
          </ul>
        </>
      }
      firstLookImages={[
        {
          src: "/images/case-studies/01-pharma-design-systems/02-typographic-scale-documentation.png",
          alt: "Typographic scale documentation for the design system",
        },
        {
          src: "/images/case-studies/01-pharma-design-systems/04-modular-step-component.png",
          alt: "Modular step component module documentation",
        },
      ]}
      // ─── Walk-through carousel ─────────────────────────────────────────
      processCarousel={
        <CaseStudyCarousel
          eyebrow="(Process & Journey)"
          heading="From context to outcome"
          openingFrame={`"This is a story about three things: a real enterprise design system problem; the strategic architecture I built to solve it; and the governance and training that let the system scale without my team being in the room for every decision."`}
          closingBridge={`"Lilly's portfolio has the same shape: multi-brand, regulated, high-stakes, audience-segmented. I've already done this work. I've already built the muscle for teaching it. I'm ready to come do it inside Lilly's system."`}
          keyPhrases={[
            "Scale without central team involvement for every decision",
            "Grow a team that does great work without me in the room",
            "Design system as strategic asset, not just a component library",
            "Governance through teaching, not enforcement",
            "Structured flexibility, not uniformity",
          ]}
          slides={[
            // ─── Slide 1 ────────────────────────────────────────────────
            {
              tag: "CONTEXT",
              title: "70+ brands, governed by 3 design systems",
              body:
                "By working within preapproved design-system components, content structures, and interaction patterns, teams could move from wireframes to final creative with fewer revisions. The shared foundation accelerated execution while preserving the flexibility required by individual brands.",
              image:
                "/images/case-studies/01-pharma-design-systems/carousel-01-pfizer-brand-index.png",
              imageAlt:
                "Pfizer brand index showing the full A–Z portfolio of 70+ product brands, each with HCP, patient, and prescribing information surfaces",
              signal:
                "I can name and frame a real enterprise problem at the right altitude for leadership.",
              anticipate:
                '"How did you quantify the problem to leadership?" → ROI documentation reported at the board level. Speed-to-market deltas. 60+ team members duplicating effort across concurrent projects. The scope itself, 70+ brands across three site types, was the case.',
            },

            // ─── Slide 2 ────────────────────────────────────────────────
            {
              tag: "STRATEGY & LEADERSHIP",
              title: "Three systems, three audiences",
              body:
                "Each one shared UX patterns, design principles, and UI foundations, but applied distinct audience logic.",
              media: (
                <BrowserFrame
                  src="/videos/carousel-02-patient-site-tour.mp4"
                  poster="/videos/carousel-02-patient-site-tour-poster.jpg"
                  url="elrexfio.com"
                  width={560}
                  tiltDegrees={0}
                />
              ),
              signal: "I think in layers and audiences, not in components.",
              anticipate:
                '"Why three systems instead of one?" → Each audience has different governance, different regulatory pathway, different content rhythm. One system would have collapsed under the weight. Shared foundations, distinct audience logic.',
            },

            // ─── Slide 3 ────────────────────────────────────────────────
            {
              tag: "SYSTEMS THAT EVOLVE",
              title: "A system that scales is a system that can evolve",
              body:
                "A QR-based, FDA-compliant mobile wallet card for iOS and Android, delivering co-pay and patient support information directly to patients' phones. The pattern wasn't possible until the system was built to support new components instead of resisting them.",
              media: (
                <div className="w-full">
                  {/* Desktop ≥ lg: full-size overlap composition */}
                  <div
                    className="hidden lg:flex"
                    style={{
                      position: "relative",
                      width: "100%",
                      justifyContent: "center",
                      alignItems: "flex-start",
                      paddingTop: "1rem",
                      paddingBottom: "5rem",
                    }}
                  >
                    <BrowserFrame
                      src="/videos/carousel-04-wallet-desktop.mp4"
                      poster="/videos/carousel-04-wallet-desktop-poster.jpg"
                      url="elrexfio.com/support-and-savings/mobile-wallet-card"
                      width={460}
                      tiltDegrees={0}
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        right: "calc(50% - 320px)",
                        bottom: "-40px",
                        width: "300px",
                        height: "460px",
                        zIndex: 1,
                        pointerEvents: "none",
                        background:
                          "radial-gradient(ellipse at center, rgba(107, 92, 255, 0.45) 0%, rgba(79, 70, 229, 0.25) 35%, rgba(232, 121, 249, 0.10) 65%, transparent 100%)",
                        filter: "blur(28px)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        right: "calc(50% - 260px)",
                        bottom: "0",
                        zIndex: 2,
                        pointerEvents: "none",
                      }}
                    >
                      <TiltedPhoneFrame
                        src="/videos/carousel-04-wallet-mobile.mp4"
                        poster="/videos/carousel-04-wallet-mobile-poster.jpg"
                        width={198}
                        tiltDegrees={8}
                      />
                    </div>
                  </div>

                  {/* Mobile < lg: same overlap composition, scaled down proportionally to ~62% */}
                  <div
                    className="flex lg:hidden"
                    style={{
                      position: "relative",
                      width: "100%",
                      justifyContent: "center",
                      alignItems: "flex-start",
                      paddingTop: "0.5rem",
                      paddingBottom: "3rem",
                    }}
                  >
                    <BrowserFrame
                      src="/videos/carousel-04-wallet-desktop.mp4"
                      poster="/videos/carousel-04-wallet-desktop-poster.jpg"
                      url="elrexfio.com/support-and-savings/mobile-wallet-card"
                      width={285}
                      tiltDegrees={0}
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        right: "calc(50% - 198px)",
                        bottom: "-24px",
                        width: "186px",
                        height: "285px",
                        zIndex: 1,
                        pointerEvents: "none",
                        background:
                          "radial-gradient(ellipse at center, rgba(107, 92, 255, 0.45) 0%, rgba(79, 70, 229, 0.25) 35%, rgba(232, 121, 249, 0.10) 65%, transparent 100%)",
                        filter: "blur(18px)",
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        right: "calc(50% - 161px)",
                        bottom: "0",
                        zIndex: 2,
                        pointerEvents: "none",
                      }}
                    >
                      <TiltedPhoneFrame
                        src="/videos/carousel-04-wallet-mobile.mp4"
                        poster="/videos/carousel-04-wallet-mobile-poster.jpg"
                        width={123}
                        tiltDegrees={8}
                      />
                    </div>
                  </div>
                </div>
              ),
              signal:
                "I think about future-state from the start. New patterns are a feature of the system, not a failure of it.",
              anticipate:
                '"What was hardest about getting the wallet card approved?" → Regulatory partnership early, not late. Co-designing with medical and legal from sprint one.',
            },

          ]}
        />
      }
      personal={{
        statement:
          "Knowing the system meant knowing how to make the most of it.",
        body: [
          "I understood the architecture, engineering capabilities, and engagement strategies behind the design system, not just its visual components. That allowed me to work directly with copywriters and creative teams to shape content, page structure, and HVA-driven user flows within a preapproved framework.",
          "Wireframes were already close to final creative because the content strategy, interaction patterns, and components had been considered together. That helped teams move faster, reduce rework, and focus more of their energy on the experience itself.",
        ],
        aside: (
          <figure>
            <div className="relative w-full overflow-hidden rounded-xl border border-border-subtle bg-bg-elevated">
              <Image
                src="/images/case-studies/01-pharma-design-systems/carousel-05-handbook.png"
                alt="Design System handbook with 150 pages teaching contributors how to use and leverage components across brand stories"
                width={1536}
                height={1024}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="w-full h-auto block"
              />
            </div>
            <figcaption className="small-text mt-4 text-text-tertiary">
              A 150-page design system handbook shared with copy, design, and
              media partners.
            </figcaption>
          </figure>
        ),
      }}
      // The live results, word for word (Shawn's call, November 30,
      // 2026): every shorter result in the brief maps onto one of these.
      outcomeList={[
        {
          headline: "Industry-first mobile wallet integration",
          description:
            "The patient\u2019s highest-value action, co-pay enrollment and support, one scan away.",
        },
        {
          headline: "Accelerated speed-to-market",
          description:
            "Across product launches spanning day-one through 5-year study implementations.",
        },
        {
          headline: "Optimized vendor management",
          description:
            "Across offshore and onshore development teams, reducing costs while maintaining brand consistency across 70+ brands.",
        },
        {
          headline: "Scalable infrastructure",
          description:
            "Built to support future therapeutic area expansion and global market entry. Markets that don't use specific talking points can omit components without breaking the system.",
        },
      ]}
      bottomImages={[
        {
          src: "/images/case-studies/01-pharma-design-systems/03-color-palette-wcag-accessibility.png",
          alt: "Color palette and WCAG accessibility documentation",
        },
        {
          src: "/images/case-studies/01-pharma-design-systems/bottom-multi-brand-output.jpg",
          alt: "Three branded mobile screens showing patient education video, treatment trial results content, and a companion medication tracking app, distinct brand identity expressed within the shared design system",
        },
      ]}
      ctaHeadline="Working through something similar?"
      related={[
        {
          slug: "multi-brand-pharma-sales-tools",
          eyebrow: "Multi-Brand Design System · Veeva + Salesforce",
          title:
            "From 12 fragmented pharma sales tools to one scalable design system",
          description:
            "Adoption from 65% to 92%. 33 reusable components. A 40% reduction in search time during HCP conversations.",
          image:
            "/images/case-studies/02-multi-brand-pharma-sales-tools/01-hero-lead-brand-wireframe-to-product.png",
        },
        {
          slug: "ai-native-product-design-lab",
          eyebrow: "Solo · AI Native Design Lab",
          title: "AI-native product design: From idea to working software",
          description:
            "Live products, working prototypes, and a published Figma plugin, built with AI-assisted development.",
          image:
            "/videos/aipatientsupport-walkthrough-poster.jpg",
        },
      ]}
    />
  );
}
