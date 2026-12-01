import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { BrowserFrame } from "@/components/BrowserFrame";
import Image from "next/image";
import Link from "next/link";
import { caseStudyGraph, pageMetadata } from "@/lib/seo";

const META = {
  path: "/work/cancer-equality-app",
  title: "A Patient Navigation Platform for Women Facing Bias in Cancer Care",
  description:
    "Built with The Chrysalis Initiative. Recognized with a D&AD Pencil for Future Impact, 2022. A two-sided platform connecting patients with trained coaches and peer navigators.",
  image: {
    url: "/images/og/cancer-equality-app.jpg",
    width: 1200,
    height: 630,
    alt: "A Patient Navigation Platform for Women Facing Bias in Cancer Care, a case study by Shawn Capizzi",
  },
};

export const metadata = pageMetadata({ ...META, type: "article" });

const ASSET_BASE = "/images/case-studies/04-cancer-equality-app";

export default function Page() {
  return (
    <CaseStudyLayout
      structuredData={caseStudyGraph(META)}
      eyebrow="(Service Design · Patient Navigation)"
      title="A patient navigation platform for women facing bias in cancer care"
      subtitle="Built with The Chrysalis Initiative. Recognized with a D&AD Pencil for Future Impact, 2022."
      heroImage={`${ASSET_BASE}/01-hero-erase-the-line-campaign-poster.jpeg`}
      heroImageAlt="Erase The Line campaign poster, patient navigation platform"
      metadata={[
        { label: "ENGAGEMENT", value: "Lead Product and Service Designer" },
        { label: "YEAR", value: "2021–2022" },
        { label: "PARTNER", value: "The Chrysalis Initiative" },
        { label: "RECOGNITION", value: "D&AD Pencil, Future Impact 2022" },
      ]}
      challenge={[
        "Women experiencing bias in cancer care needed access to trusted coaching, practical advocacy tools, and help navigating treatment decisions.",
        "The Chrysalis Initiative had developed a valuable coaching service, but much of its operation relied on spreadsheets and email. Supporting more patients required a scalable service infrastructure.",
      ]}
      insight={{
        variant: "visual",
        eyebrow: "The defining decision",
        statement:
          "The challenge wasn\u2019t replacing a spreadsheet. It was making human support scalable.",
        media: (
          <figure>
            <BrowserFrame
              src="/videos/bc-navi-coach-dashboard.mp4"
              poster="/videos/bc-navi-coach-dashboard-poster.jpg"
              url="Prototype, used to validate user flows"
              width={560}
              fallbackAspect={1848 / 1530}
              tiltDegrees={0}
              theme="dark"
              ariaLabel="BC Navi platform walkthrough: marketing site, coach pairing, patient dashboard, and education modules"
              loop
              autoPlay
            />
            <figcaption className="small-text text-center text-text-tertiary">
              A 44-second walkthrough of the prototype: the public
              marketing site, the personal coach pairing, the patient-facing
              dashboard, and the breast cancer education modules.
            </figcaption>
          </figure>
        ),
      }}
      contribution={
        <>
          <p>
            <Link
              href="/engagements#leadership"
              className="text-link hover:text-link-hover transition-colors"
            >
              I led product and service design across the patient and coach
              experiences
            </Link>
            , beginning with research into the program’s operations and
            coaching workflows.
          </p>
          <p>
            The resulting platform connected coach onboarding, patient
            matching, session records, communication, and education within a
            role-based experience.
          </p>
          <p>
            Careful attention to content, language, and usability helped
            ensure the platform could support people navigating difficult
            healthcare decisions without adding unnecessary complexity.
          </p>
        </>
      }
      // The brief's dash before "the founder" is a colon here, Shawn's
      // call: punctuation only, wording unchanged.
      personal={{
        placement: "afterContribution",
        statement: "Some projects remind you why you chose this profession.",
        body: [
          "This was one of them. I worked with a remarkable team on something far more important than launching another digital product.",
          "Before designing screens, I wanted to understand the people making the coaching program work: the founder, the coaches, and ultimately the women relying on that support.",
          "Working together, we translated a highly personal service into a digital experience that could reach more people without losing sight of the relationships that made it valuable.",
          "It\u2019s the kind of work I\u2019m proud to have been part of.",
        ],
        aside: (
          <div className="relative w-full overflow-hidden rounded-xl border border-border-subtle bg-bg-elevated">
            <Image
              src={`${ASSET_BASE}/operational-platform-marketing.jpg`}
              alt="BC Navi platform marketing moment: documentary still, App Store listing, and the iPad-rendered member experience"
              width={1920}
              height={1080}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="w-full h-auto block"
            />
          </div>
        ),
      }}
      firstLookImages={[
        {
          src: `${ASSET_BASE}/02-app-marketing-site-laptop.jpeg`,
          alt: "App marketing site rendered on laptop",
        },
        {
          src: `${ASSET_BASE}/03-sign-up-and-logged-in-view-wireframes.jpeg`,
          alt: "Sign up page and logged-in view wireframes",
        },
      ]}
      // The live results, word for word, except as noted (Shawn's call,
      // November 30, 2026): the trial and standard-of-care figures follow the
      // published source, MM+M's 2022 Best in Show write-up ("a 50% increase
      // in trial enrollment by Black women", "93% of participants reporting
      // improved care"), and the two results with no source are cut.
      outcomeList={[
        {
          headline: "Recognized with a D&AD Pencil",
          description:
            "Future Impact Initiative, 2022. Top 1% of design awards globally, peer-recognized signal that the work mattered.",
        },
        {
          headline: "Reported 50% rise in clinical trial enrollment among program users",
          description:
            "Patients who used the platform were significantly more likely to participate in trials that could improve their care.",
        },
        {
          headline: "93% of users reported improved standard of care",
          description:
            "Outcomes that mean something in oncology specifically.",
        },
        {
          headline: "National reach for the initiative",
          description:
            "The Chrysalis Initiative's program grew its hospital relationships and drew national media coverage. My work was the system beneath it: the coach experience, the patient dashboard, and the service that connected them.",
        },
        {
          headline: "Live operational improvement",
          description:
            "The platform replaced Excel-document-and-email workflows with a real-time coach dashboard, enabling tracking, refinement, and continuous improvement based on actual usage data.",
        },
      ]}
      bottomImages={[
        {
          src: `${ASSET_BASE}/04-patient-connection-wireframe-detail.jpeg`,
          alt: "Patient connection wireframe detail",
        },
        {
          src: `${ASSET_BASE}/06-dand-pencil-future-impact-2022.jpeg`,
          alt: "D&AD Pencil Future Impact Initiative 2022",
        },
      ]}
      closer={[
        "A D&AD Pencil is meaningful. It's a peer-recognized signal that the work is good. But the more important outcome is what happens when an app like this exists in someone's life at the moment they need it.",
        "The recognition was the wrapper. The patients who got through the system to better care were the work.",
      ]}
      ctaHeadline="Working on patient experience or healthcare equity?"
      related={[
        {
          slug: "pharma-design-systems",
          eyebrow: "Multi-Brand · 3x Design Systems · Governance",
          title: "Building digital governance across 70+ therapeutic brands",
          description:
            "$3.5M+ in digital transformation. Industry-first mobile wallet integration for patient medication information.",
          image: "/images/hero/consumer-care-hub-hero-balanced.gif",
        },
        {
          slug: "ai-native-product-design-lab",
          eyebrow: "Solo · AI Native Design Lab",
          title: "Building an AI-native product design lab",
          description:
            "A working AI-native product design practice, UXR tools, prototype agents, healthcare-first applications.",
          image:
            "/images/case-studies/05-ai-native-product-design-lab/01-hero-ai-native-design-lab.png",
        },
      ]}
    />
  );
}
