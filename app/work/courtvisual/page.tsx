import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { TiltedPhonePair } from "@/components/TiltedPhonePair";
import { PhoneFan } from "@/components/PhoneFan";
import { CollapsibleSection } from "@/components/CollapsibleSection";
import Image from "next/image";
import { caseStudyGraph, pageMetadata } from "@/lib/seo";

const META = {
  path: "/work/courtvisual",
  title: "CourtVisual: Which Game Is Worth Your Night?",
  description:
    "A multi-sport app that scores how worth watching tonight's games are, tuned to your taste, then points you where to watch and how to get in. Product, build, and go-to-market shipped solo, concept to live PWA, with AI as the partner.",
  image: {
    url: "/images/og/courtvisual.jpg",
    width: 1200,
    height: 630,
    alt: "CourtVisual: Which game is worth your night? A case study by Shawn Capizzi",
  },
};

export const metadata = pageMetadata({ ...META, type: "article" });

const ASSET_BASE = "/images/case-studies/07-courtvisual";

export default function Page() {
  return (
    <CaseStudyLayout
      structuredData={caseStudyGraph(META)}
      eyebrow="(Case Study)"
      title="CourtVisual: Helping sports fans decide which game is worth watching"
      subtitle="A live, personalized sports discovery product designed, built, and launched independently using AI-assisted development."
      heroImage={`${ASSET_BASE}/02-game-card-score-ring.png`}
      heroImageAlt="CourtVisual home screen: a Knicks game scored 9.3 out of 10, with the team and sport picker"
      heroSlot={
        <TiltedPhonePair
          rightStartDelayMs={0}
          leftStartDelayMs={16000}
          left={{
            src: "/videos/courtvisual-onboarding-demo.mp4",
            poster: "/videos/courtvisual-onboarding-poster.jpg",
            alt: "CourtVisual onboarding: following a team, the app taking on its colors and reordering the slate.",
            caption: "Onboarding: pick a team, the app suits up",
          }}
          right={{
            src: "/videos/courtvisual-ranking-demo.mp4",
            poster: "/videos/courtvisual-ranking-poster.jpg",
            alt: "CourtVisual live slate: tonight's games scored 0 to 10 and ranked, each card showing where to watch and tickets.",
            caption: "The slate: every game scored and ranked",
          }}
        />
      }
      metadata={[
        { label: "SCOPE", value: "Solo product, concept to live PWA" },
        { label: "YEAR", value: "2025–present" },
        {
          label: "CAPABILITIES",
          value:
            "Product design · Experience architecture · AI-assisted full-stack build · Live data integration · Go-to-market",
        },
        {
          label: "STACK",
          value:
            "Next.js · React · Tailwind · Supabase · Vercel · Claude Code · ChatGPT",
        },
      ]}
      // The brief's section names fit a self-initiated product better than
      // the layout's defaults (November 30, 2026).
      headings={{
        challenge: "The opportunity",
        contribution: "What I built",
        results: "The result",
      }}
      challenge={[
        "Sports schedules, broadcasts, and ticket information are scattered across different platforms. Finding a game is easy. Knowing which game is actually worth watching is harder.",
      ]}
      insight={{
        variant: "visual",
        eyebrow: "The defining insight",
        statement:
          "Fans don’t need another schedule. They need to know which game is worth their night.",
        media: (
          <Image
            src={`${ASSET_BASE}/02-game-card-score-ring.png`}
            alt="A CourtVisual game card: Knicks vs Spurs scored 9.3 out of 10, with the verdict “Worth the watch. Everything on the line.” and a Hottest Ticket tag"
            width={574}
            height={328}
            sizes="(min-width: 1024px) 574px, 100vw"
            className="w-full max-w-[574px] h-auto block mx-auto rounded-2xl"
          />
        ),
      }}
      contribution={
        <>
          <p>
            I designed and developed CourtVisual, a progressive web app that
            scores games from 0 to 10 using four factors: stakes, rivalry, the
            race, and matchup.
          </p>
          <p>
            Personalization allows fans to tune rankings around their
            interests, while each game card combines an explanation of its
            score with broadcast and ticket information.
          </p>
          <p>
            I defined the product strategy, experience architecture, scoring
            logic, interaction design, and data relationships, using Claude
            Code and ChatGPT to accelerate implementation.
          </p>
          <p>
            The application uses Next.js, Supabase, Vercel, and live sports
            data feeds, with row-level security protecting individual user
            preferences.
          </p>
        </>
      }
      // The note runs straight on from What I built, and the PRD-to-shipped
      // progression follows it at full width (the brief: "place the personal
      // contribution with the concept-to-production progression").
      personal={{
        placement: "afterContribution",
        statement:
          "I don’t stop when an idea looks good. I want to know if it actually works.",
        body: [
          "CourtVisual started with a question I couldn’t shake after a Mets game. Rather than leave it as an idea, I built a product to explore the answer.",
          "I worked through the strategy, data, interactions, visual design, and development, using AI as a build partner while making the product decisions myself.",
          "The most satisfying part wasn’t getting the first version working. It was refining the experience until the information became something a fan could actually use to make a decision.",
        ],
      }}
      processCarousel={
        <section className="section border-t border-border-subtle">
          <div className="max-w-content mx-auto px-6 md:px-8 lg:px-12">
            <p className="eyebrow">The progression · From PRD to shipped</p>
            <h2 className="section-title max-w-3xl">
              Proving the idea was the easy part
            </h2>
            <div>
              <PhoneFan
                phones={[
                  {
                    src: `${ASSET_BASE}/09-progression-prd.png`,
                    alt: "v1 from the PRD: a Game Excitement Analyzer with four priority sliders and an uncapped total weight.",
                    label: "v1 · the PRD",
                  },
                  {
                    src: `${ASSET_BASE}/10-progression-ranking.png`,
                    alt: "The middle build: a ranked slate, each game scored with a why-it-scores breakdown.",
                    label: "v2 · ranked build",
                  },
                  {
                    src: `${ASSET_BASE}/11-progression-card.png`,
                    alt: "The shipped card: a Subway Series game scored on Stakes, Rivalry, The race, and Matchup, with a verdict and ticket path.",
                    label: "v3 · shipped",
                  },
                ]}
              />
            </div>
            <p className="mt-10 md:mt-14 max-w-3xl body-text text-text-secondary">
              Left to right is the whole arc. v1 came straight out of a full
              PRD: raw sliders and an uncapped score past 14. It proved the
              idea but wasn&apos;t useful. The middle build capped it to a
              legible 0 to 10 and ranked the slate. The third is where it
              landed: each card carries the four factors a fan feels, Stakes,
              Rivalry, the race, and Matchup, with a plain-English read of why.
            </p>
          </div>
        </section>
      }
      projectShowcases={[
        {
          eyebrow: "Live data · Not a static list",
          title: "Scored from live pipes, and find, watch, buy on one card",
          description: [
            "The slate is built from real-time feeds, not a database I keep by hand. Fixtures, scores, standings, projected competitiveness, where to watch, and the ticket path all flow in live, and the score re-reads as the night develops.",
            "That's the market position: one card tells you a game is worth watching, where to watch it, and how to get in, the jobs a fan splits across a handful of apps, collapsed into one decision.",
          ],
          links: [
            { label: "See the live app", href: "https://www.courtvisual.com" },
          ],
          images: [
            {
              src: `${ASSET_BASE}/04-live-slate-watch-and-tickets.png`,
              alt: "CourtVisual search results, Rivalry Showdowns: ranked Mets vs Yankees Subway Series games, each scored with a breakdown and a ticket path.",
              maxWidthClass: "max-w-xl",
            },
          ],
        },
        {
          eyebrow: "Built for the moment · 2026 World Cup",
          title: "The World Cup, live and in its own colors",
          description: [
            "With the calendar crowded, the World Cup is the night most people want to find, and the product leans in. The feed is fixtures-first from live international sources, so a match appears the moment it's scheduled, tickets or not.",
            "Each card wears both nations' federation crests and colors, the one place the product shows a crest, since club cards stay color-only by design. The color runs through a luminance floor so navy and near-black kits stay legible on a dark card, the detail that separates a product from a template.",
          ],
          images: [
            {
              src: `${ASSET_BASE}/05-world-cup-crest-cards-1.png`,
              alt: "CourtVisual World Cup view: Turkiye vs United States scored 8.0, both federation crests beside the matchup, green pitch color, and where-to-watch.",
              maxWidthClass: "max-w-xl",
            },
          ],
        },
      ]}
      // The build details sit collapsed, as the brief suggests: the scan
      // stays on the product, and the architecture is one click away.
      afterShowcases={
        <CollapsibleSection id="technical-details" heading="Technical details">
          <h3 className="card-title text-text-primary">
            I found the pipes, then wired them
          </h3>
          <div className="prose-block text-text-secondary">
            <p>
              A scoring product is only as trustworthy as its data. I used AI
              to map which live feeds existed, then architected the data layer
              myself. Each fan&apos;s state, teams, sliders, follows, lives in
              Supabase behind row-level security, enforced at the database, so
              a row is readable only by its owner.
            </p>
            <p>
              The feeds are keyed server-side and deployed continuously on
              Vercel. The tools moved fast through the boilerplate; the
              architecture, what connects to what and what the score may
              claim, stayed my call. The screens get the attention. This is
              the part that makes the number mean something.
            </p>
          </div>
          <div className="mt-10 md:mt-12 overflow-hidden rounded-xl border border-border-subtle bg-bg-elevated">
            <Image
              src={`${ASSET_BASE}/07-engine-supabase-rls.png`}
              alt="Supabase SQL editor: a user_state table with row-level security and an 'own state' policy restricting each row to its owner via auth.uid()."
              width={1136}
              height={710}
              sizes="(min-width: 1024px) 768px, 100vw"
              className="w-full h-auto block"
            />
          </div>
          <div className="mt-8">
            <a
              href="https://www.courtvisual.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-see btn-sm"
            >
              Open CourtVisual
              <span aria-hidden="true" className="ml-2">
                →
              </span>
            </a>
          </div>
        </CollapsibleSection>
      }
      outcomeList={[
        {
          headline: "A live, multi-sport excitement engine",
          description:
            "Every game scored 0 to 10 from real-time data, each with a plain-English verdict. A living read on tonight, not a static list.",
        },
        {
          headline: "Personalization that reorders the slate",
          description:
            "Presets, per-factor sliders, and follows for teams, sports, players, and a city. The same games rank differently for a die-hard, a neutral, and a single-player fan.",
        },
        {
          headline: "Find, watch, and buy, unified",
          description:
            "The excitement read, where to watch, and the ticket path on one card, a journey split across separate apps today.",
        },
        {
          headline: "Shipped for a live moment, the 2026 World Cup",
          description:
            "A fixtures-first tournament feed with per-team federation crests and luminance-safe color, plus honest, team-level player follows.",
        },
        {
          headline: "A design system that scales calm",
          description:
            "One restrained system across onboarding, settings, loading, and empty states, so the data-rich card stays the star.",
        },
        {
          headline: "Concept to live PWA in 50 to 60 hours",
          description:
            "Product design and AI-assisted full-stack build on Next.js, Supabase, and Vercel. Shipped solo in roughly 50 to 60 hours, deployed continuously from v1 to a mature tool.",
        },
      ]}
      outcomesSummary="CourtVisual demonstrates how experienced product judgment and AI-assisted engineering can turn an identified opportunity into working software."
      ctaHeadline="Building a product that turns live data into a decision?"
      related={[
        {
          slug: "ai-native-product-design-lab",
          eyebrow: "Solo · AI Native Design Lab",
          title: "Building an AI-native product design lab",
          description:
            "A working AI-native product design practice. UXR tools, prototype agents, healthcare-first applications.",
          image:
            "/images/case-studies/05-ai-native-product-design-lab/01-hero-ai-native-design-lab.png",
        },
        {
          slug: "pharma-design-systems",
          eyebrow: "Multi-Brand · 3x Design Systems · Governance",
          title: "Building digital governance across 70+ therapeutic brands",
          description:
            "$3.5M+ in digital transformation. Industry-first mobile wallet integration for patient medication information.",
          image: "/images/hero/consumer-care-hub-hero-balanced.gif",
        },
      ]}
    />
  );
}
