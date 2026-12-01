import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { BrowserFrame } from "@/components/BrowserFrame";
import { VideoWithPlayOverlay } from "@/components/VideoWithPlayOverlay";
import { CollapsibleSection } from "@/components/CollapsibleSection";
import { InViewVideo } from "@/components/InViewVideo";
import Image from "next/image";
import { caseStudyGraph, pageMetadata } from "@/lib/seo";

const META = {
  path: "/work/ai-native-product-design-lab",
  title: "AI-Native Product Design: Idea to In-Market",
  description:
    "How I design, build, and ship with AI: production software designed and shipped solo, working prototypes in days, and a Figma plugin in the Community.",
  image: {
    url: "/images/og/ai-native-product-design-lab.jpg",
    width: 1200,
    height: 630,
    alt: "How I use AI to get from idea to in-market software faster, a case study by Shawn Capizzi",
  },
};

export const metadata = pageMetadata({ ...META, type: "article" });

const ASSET_BASE = "/images/case-studies/05-ai-native-product-design-lab";

const EARLIER_EXPERIMENTS = [
  {
    name: "UX Research Advisor",
    what: "UX research and marketing opportunities, from the data you provide.",
    href: "https://chatgpt.com/g/g-MTnad2Xgw-ux-research-advisor",
  },
  {
    name: "Product Story, Strategy and Case Study Partner",
    what: "Product definitions and case studies.",
    href: "https://chatgpt.com/g/g-FFhKQN1Oa-product-story-strategy-and-case-study-partner",
  },
  {
    name: "AEM Design Assistant",
    what: "AEM, Adobe Target, and DAM practice for storytelling and personalization.",
    href: "https://chatgpt.com/g/g-w8akbOHzb-aem-design-assistant",
  },
];

/**
 * The product gallery under AI Patient Support (November 30, 2026, Shawn's
 * case study brief): one image, the brief's short description, and one
 * link per product, so the three actions sit on one baseline. The case
 * studies behind CourtVisual and the Pfizer governance work are in Related
 * projects. AI Patient Support keeps its full section above until the Live
 * Health Data case study ships (Shawn's call); then it joins this row.
 */
type GalleryItem = {
  key: string;
  label: string;
  name: string;
  body: string;
  href: string;
  linkLabel: string;
  image: string;
  imageAlt: string;
  /** When set, the tile plays this reel; the image is its poster. */
  video?: string;
};

const GALLERY: GalleryItem[] = [
  {
    key: "courtvisual",
    label: "Live product",
    name: "CourtVisual",
    body: "A personalized sports discovery app combining live game data, explainable scoring, broadcast information, and ticket access in a single experience.",
    href: "https://www.courtvisual.com",
    linkLabel: "Open courtvisual.com",
    image: "/images/case-studies/07-courtvisual/04-live-slate-watch-and-tickets.png",
    imageAlt: "CourtVisual live slate: ranked Mets vs Yankees games, each scored with a breakdown and a ticket path",
  },
  {
    key: "clinicaltrialsforme",
    label: "Preview",
    name: "ClinicalTrialsForMe",
    body: "A clinical trial discovery experience focused on making research information more understandable and helping people identify and compare relevant studies.",
    href: "https://clinicaltrialsforme.com",
    linkLabel: "Preview clinicaltrialsforme.com",
    image: "/videos/clinicaltrialsforme-walkthrough-poster.jpg",
    imageAlt: "ClinicalTrialsForMe preview: search by condition, then compare open studies",
    video: "/videos/clinicaltrialsforme-walkthrough.mp4",
  },
  {
    key: "detached-instance-finder",
    label: "Published Figma plugin",
    name: "Detached Instance Finder",
    body: "A design-system governance utility that identifies potentially detached components and helps teams detect drift in shared UI libraries.",
    href: "https://www.figma.com/community/plugin/1639652505677306792",
    linkLabel: "Open in Figma Community",
    image: `${ASSET_BASE}/13-detached-instance-finder-cover.jpg`,
    imageAlt: "Detached Instance Finder cover art: a layer list with one frame flagged as detached, beside the plugin name",
  },
];

/**
 * The lab page stays a case study, revised September 2026. What changed:
 *   - AI Patient Support is live, not a concept. The address bar labels
 *     now show the real domain, the reel plays inside a browser frame, and
 *     the copy no longer lists condition counts that drift as the product
 *     grows. The full story moves to the Live Health Data case study when
 *     that page ships; this block then shortens to a pointer.
 *   - November 30, 2026 (Shawn's case study brief): the brief's opening,
 *     principle, approach, and personal note replace the long creative
 *     background and the pull quotes; the production block became the
 *     gallery row (GALLERY, above). The ClinicalTrialsForMe card plays the
 *     39-second walkthrough Shawn supplied (H.264 CRF 24, faststart, no
 *     audio). Channel Optimizer stays its own section, labeled a proof of
 *     concept for a media tracking and buying tool (Shawn's words).
 *   - The three Custom GPTs sit in one collapsed "Earlier experiments"
 *     block after the showcases (September 2026), so current products lead.
 *   - No comparisons with other consultants or builders. The opening and
 *     outcomes describe Shawn's own part instead: defining the
 *     problem, directing the tools, refining the experience, making the
 *     tradeoffs, and shipping something usable.
 *   - The 2018 voice section links to its own case study.
 *   - Em dashes removed from copy and metadata.
 */
export default function Page() {
  return (
    <CaseStudyLayout
      structuredData={caseStudyGraph(META)}
      eyebrow="(Case Study)"
      title="AI-native product design: From idea to working software"
      subtitle="Using AI-assisted research, prototyping, and development to make emerging opportunities tangible, testable, and ready for real-world use."
      // The hero is AI Patient Support's walkthrough, the Lab's lead product
      // (Shawn's call, November 30, 2026: the Custom GPTs it replaced are
      // old work). The reel left its own section so it plays once.
      heroImage="/videos/aipatientsupport-walkthrough-poster.jpg"
      heroImageAlt="AI Patient Support, the live home page with condition search"
      heroSlot={
        <figure className="mx-auto max-w-3xl">
          <BrowserFrame
            src="/videos/aipatientsupport-walkthrough.mp4"
            poster="/videos/aipatientsupport-walkthrough-poster.jpg"
            url="aipatientsupport.com"
            width={720}
            fallbackAspect={1400 / 1080}
            tiltDegrees={0}
            theme="dark"
            ariaLabel="AI Patient Support walkthrough: condition search, a drug page with its materials, the FDA source letter, and the paying-for-treatment path"
            loop
            autoPlay
          />
          <figcaption className="small-text mt-4 text-center text-text-tertiary">
            A 30-second walkthrough: search by condition, open a drug, read
            the source document, find the path to paying for treatment.
          </figcaption>
        </figure>
      }
      metadata={[
        { label: "SCOPE", value: "Personal lab + selective client integration" },
        { label: "YEAR", value: "2022 to present" },
        {
          label: "CAPABILITIES",
          value:
            "AI prototyping · Agentic build pipelines · Methodology · Vendor-agnostic advisory",
        },
        {
          label: "STACK",
          value:
            "Claude Code · ChatGPT · Next.js · Supabase · Vercel · Tailwind · v0 · Base44 · Midjourney · Runway",
        },
      ]}
      headings={{
        challenge: "The opportunity",
        contribution: "My approach",
      }}
      challenge={[
        "AI has reduced the time and resources required to explore an idea. But faster execution doesn’t eliminate the need for product strategy, user experience design, technical judgment, or trustworthy information.",
      ]}
      insight={{
        variant: "statement",
        eyebrow: "The defining principle",
        statement:
          "AI accelerates what we can build. Judgment determines what’s worth building.",
      }}
      contribution={
        <>
          <p>
            I combine UX strategy, interaction design, AI-assisted
            development, and rapid prototyping to move from problem
            definition to working products.
          </p>
          <p>
            I remain responsible for the product decisions: information
            architecture, user journeys, data sourcing, interface behavior,
            tradeoffs, testing, and refinement.
          </p>
        </>
      }
      personal={{
        placement: "afterContribution",
        statement:
          "I’ve always enjoyed making things with people who see the world differently.",
        body: [
          "That curiosity runs from years of collaborating on live art and music performances to the AI-powered products I build today.",
          "I enjoy experimenting, connecting ideas across disciplines, and making something tangible that others can react to, challenge, and improve.",
          "AI has dramatically accelerated what I can create, but it hasn’t changed what I value most: good ideas, thoughtful decisions, and the creative energy that comes from making something useful with other people.",
        ],
      }}
      projectShowcases={[
        {
          id: "ai-patient-support",
          eyebrow: "Live product · Healthcare patient navigation",
          title: "AI Patient Support",
          description: [
            "The future of healthcare is disease-first, brand-second. AI Patient Support is the working product that proves it. Instead of patients searching across twelve brand sites for assistance, they search by their condition and find every option in one place: support programs, savings paths, studies, videos, and patient stories, verified and organized by condition rather than by the company selling the drug.",
            "Every drug page pulls from the public record: medication information from DailyMed and openFDA, trials from ClinicalTrials.gov, with the government record always one click away and a plain statement when something cannot be traced to a source. Media is tagged by length, source, and category so a patient can find a two-minute video or a full study without wading through either.",
          ],
          links: [
            { label: "Open aipatientsupport.com", href: "https://aipatientsupport.com" },
          ],
          images: [
            {
              src: `${ASSET_BASE}/11-aipatientsupport-live-home.png`,
              alt: "AI Patient Support, live: the home page with condition search and the browse-by-condition grid",
              browserFrame: { url: "aipatientsupport.com", aspectRatio: 1204 / 884 },
            },
            {
              src: `${ASSET_BASE}/12-aipatientsupport-live-drug-timeline.png`,
              alt: "AI Patient Support, live: a drug page's approval timeline, each entry linking to the FDA's own approval letter",
              browserFrame: { url: "aipatientsupport.com", aspectRatio: 1204 / 884 },
            },
          ],
        },
        {
          customContent: (
            <div className="card-grid grid-cols-1 lg:grid-cols-3">
              {GALLERY.map((p) => (
                <article key={p.key} className="flex flex-col card">
                  <div className="relative aspect-[16/10] bg-bg-raised overflow-hidden">
                    {p.video ? (
                      <InViewVideo src={p.video} poster={p.image} />
                    ) : (
                      <Image
                        src={p.image}
                        alt={p.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 33vw, 100vw"
                        className="object-cover object-top"
                      />
                    )}
                  </div>
                  <div className="card-body flex flex-col flex-1">
                    <p className="metadata-label">{p.label}</p>
                    <h3 className="card-title text-text-primary">{p.name}</h3>
                    <p className="card-text text-text-secondary">{p.body}</p>
                    <div className="card-foot">
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-see btn-sm"
                      >
                        {p.linkLabel}
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ),
        },
        {
          eyebrow: "Proof of concept · Media tracking and buying tool, built in v0",
          title: "Channel Optimizer",
          description: [
            "An AI-assisted dashboard for media buying and mix decision support, built in v0. Channel performance, engagement metrics, and AI-generated insights and recommendations: “Increase budget allocation to social media campaigns by 15%,” “Consider reducing radio ad spend and reallocating to higher-performing channels.”",
            "Built and refined over 3 days. Would have taken a 4-week sprint in 2022, with a team of designers and engineers.",
          ],
          images: [
            {
              src: `${ASSET_BASE}/03-channel-optimizer-in-v0-environment.gif`,
              alt: "Channel Optimizer media-mix dashboard built in v0, showing channel performance metrics and AI-generated reallocation recommendations",
            },
          ],
        },
        {
          eyebrow: "Before AI · Voice design in 2018",
          title: "The instinct predates the tools",
          description: [
            "This pattern did not start with AI. In 2018, before “conversational design” was a discipline anyone hired for, I built a voice-first medication-adherence prototype as an Alexa Skill on the Amazon Echo.",
            "It is the same instinct the AI work runs on. The architecture around the interaction is the product, whether the surface is a voice skill in 2018 or an AI agent today: map the intent before the interface, design the repair before the success state, and treat what the system says as carefully as what it does. I build for new touchpoints early, on purpose, so that by the time a team needs them I have already learned where they break.",
          ],
          links: [
            {
              label: "Read the VUI Pill Tracker case study",
              href: "/work/vui-voice-pill-tracker",
            },
            {
              label: "See the conversational-design discipline behind it",
              href: "/engagements#advisory",
            },
          ],
          customContent: (
            <figure className="mx-auto max-w-2xl">
              <VideoWithPlayOverlay
                src="/videos/pill-tracker-vui-demo.mp4"
                poster="/images/case-studies/06-vui-voice-pill-tracker/01-vui-demo-poster.jpg"
                ariaLabel="Demo walkthrough of the VUI Pill Tracker Alexa Skill prototype: setting a daily medication reminder, querying status, and confirming a dose entirely by voice."
              />
              <figcaption className="small-text mt-4 text-center text-text-tertiary">
                The 2018 Alexa Skill prototype in motion: setting a reminder,
                checking status, and confirming a dose, entirely by voice.
              </figcaption>
            </figure>
          ),
        },
      ]}
      afterShowcases={
        <CollapsibleSection id="earlier-experiments" heading="Earlier experiments">
          <p className="body-text text-text-secondary">
            Three Custom GPTs: earlier explorations in applying AI to
            research, product strategy, and content workflows. They still work
            in ChatGPT.
          </p>
          <ul className="mt-5 space-y-4">
            {EARLIER_EXPERIMENTS.map((gpt) => (
              <li key={gpt.href}>
                <a
                  href={gpt.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-medium text-link hover:text-link-hover transition-colors"
                >
                  {gpt.name}{" "}
                  <span aria-hidden="true">&rarr;</span>
                </a>
                <p className="small-text mt-1 text-text-tertiary">{gpt.what}</p>
              </li>
            ))}
          </ul>
        </CollapsibleSection>
      }
      outcomeList={[
        {
          headline: "Production software, designed, built, and shipped solo",
          description:
            "Research through deploy, with Claude Code and ChatGPT as working partners, not demos.",
        },
        {
          headline: "Working prototypes built in days, not weeks",
          description:
            "AI Patient Support and Channel Optimizer began as prototypes built with AI-assisted development tools (v0, Base44, Claude, ChatGPT) in days, not sprints.",
        },
        {
          headline: "A Figma plugin published to the Community",
          description:
            "Detached Instance Finder, concepted, designed, and built end to end. Surfaces detached components before they erode the system, the same governance instinct scaled down to a single tool.",
        },
        {
          headline: "An AI advisory practice grounded in building",
          description:
            "Advice comes from the tools I use to ship, with no vendor to sell. The Automation Opportunity Assessment framework moves teams from intent to a prioritized roadmap.",
        },
        {
          headline: "A repeatable methodology for integrating AI into business workflows",
          description:
            "Custom frameworks feed AI the inputs it needs to produce real strategic work, tailored to your business, not generic output.",
        },
      ]}
      outcomesSummary="Working products and prototypes let teams evaluate ideas earlier, clarify requirements, test user experience assumptions, and make better-informed investment decisions."
      ctaHeadline="Working through AI integration in your team?"
      related={[
        {
          slug: "courtvisual",
          eyebrow: "Solo build · Live product · courtvisual.com",
          title: "A multi-sport product that scores every game by what's worth watching",
          description:
            "Designed, built, and shipped solo. Six leagues, a 151-team catalog, a four-factor excitement engine, and live data feeds.",
          image: "/images/case-studies/07-courtvisual/02-game-card-score-ring.png",
        },
        {
          slug: "pharma-design-systems",
          eyebrow: "Enterprise pharma · Governance · 70+ brands",
          title: "Building digital governance across 70+ therapeutic brands",
          description:
            "$3.5M+ in digital transformation. Industry-first mobile wallet integration for patient medication information.",
          image: "/images/hero/consumer-care-hub-hero-balanced.gif",
        },
      ]}
    />
  );
}
