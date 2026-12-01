import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { RotatingProductShowcase } from "@/components/RotatingProductShowcase";
import Link from "next/link";
import { caseStudyGraph, pageMetadata } from "@/lib/seo";

const META = {
  path: "/work/enterprise-financial-services-crm",
  title: "Bloomberg CRM Redesign: $1.5M+ Annual ROI",
  description:
    "Redesigning rep workflows inside a terminal-driven CRM environment used company-wide. Contextual inquiry across three salesperson types. $1.5M+ in annual ROI.",
  image: {
    url: "/images/og/enterprise-financial-services-crm.jpg",
    width: 1200,
    height: 630,
    alt: "Redesigning a terminal-based CRM to return $1.5M+ annually, a case study by Shawn Capizzi",
  },
};

export const metadata = pageMetadata({ ...META, type: "article" });

const ASSET_BASE =
  "/images/case-studies/03-enterprise-financial-services-crm";

export default function Page() {
  return (
    <CaseStudyLayout
      structuredData={caseStudyGraph(META)}
      eyebrow="(Case Study)"
      title="Redesigning Bloomberg CRM workflows to deliver $1.5M+ in annual ROI"
      subtitle="Improving a terminal-based enterprise CRM through contextual inquiry, information architecture, and workflow optimization."
      heroImage={`${ASSET_BASE}/01-hero-final-person-view-terminal.png`}
      heroImageAlt="Final Person View in terminal CRM environment"
      // No YEAR item (Shawn's call, November 23, 2026).
      metadata={[
        { label: "ENGAGEMENT", value: "Researcher + Engagement Strategist Lead" },
        { label: "SCOPE", value: "Three salesperson types · command-line CRM" },
        { label: "METHODOLOGY", value: "Contextual inquiry · workflow optimization" },
      ]}
      challenge={[
        "Three distinct sales roles relied on the same dense CRM environment, but their workflows and information needs differed. The opportunity was to reduce friction and accelerate decisions without disrupting the terminal platform that supported their daily work.",
      ]}
      insight={{
        variant: "metric",
        metric: "$1.5M+",
        label: "annual CRM transformation ROI",
        context:
          "Research across three salesperson types identified the workflow changes that mattered most.",
      }}
      contribution={
        <>
          <p>
            <Link
              href="/engagements#advisory"
              className="text-link hover:text-link-hover transition-colors"
            >
              I led in-person user research and engagement strategy
            </Link>
            , using contextual inquiry, card sorting, interview stimuli, and
            prototype feedback to understand how each salesperson type worked.
          </p>
          <p>
            Research findings informed a prioritized redesign of information
            architecture, navigation, dashboards, and CRM modules. I translated
            observed workflow friction into screen-level recommendations that
            development teams could implement within the existing terminal
            architecture. Every recommendation was ranked by its effect on the
            high-value actions the CRM exists for: selling seats, expanding
            relationships among existing seat-holders, and keeping them.
          </p>
        </>
      }
      // The field research reel sits beside the personal note (the brief:
      // "place the personal section alongside the research evidence").
      personal={{
        placement: "afterContribution",
        statement:
          "The people closest to the work usually know where the friction lives.",
        body: [
          "My favorite part of research is sitting with people, watching how they work, and discovering the things that don\u2019t come up in a requirements meeting.",
          "For Bloomberg, I personally prepared and conducted interviews across three sales roles, bringing card sorts and prototypes into the conversations. I wanted to understand not only what people said they needed, but what their daily behavior revealed.",
          "Then I connected those observations to design decisions the development team could actually implement.",
        ],
        aside: (
          <RotatingProductShowcase
            intervalMs={3150}
            aspectRatio="4 / 3"
            items={[
              {
                src: `${ASSET_BASE}/card-sort-data-model.png`,
                alt: "Handwritten card-sort cards laying out the rep data model: Position, Contact Name, Last Login, Cell Number, Type, Days, Competing Products, Tags, Asset Classes, Add to My Contacts, Make Inactive",
                label: "Card sort · rep data model in field research",
              },
              {
                src: `${ASSET_BASE}/field-research-whiteboard-synthesis.png`,
                alt: "Two team members synthesizing field research notes on a whiteboard with sticky-note clusters",
                label: "Whiteboard synthesis · cross-stakeholder sessions",
              },
              {
                src: `${ASSET_BASE}/03-miro-research-synthesis-template.png`,
                alt: "Miro research synthesis template aggregating findings across stakeholders",
                label: "Miro template · synthesis across stakeholders",
              },
            ]}
          />
        ),
      }}
      firstLook={
        <>
          {/* ─── First look: spec to terminal ─── */}
          <section
            aria-labelledby="crm-wireframes-to-terminal"
            className="mx-auto max-w-content px-6 pt-6 md:pt-8 pb-16 md:pb-24"
          >
            <div className="mb-8 md:mb-10 max-w-2xl mx-auto text-center">
              <p className="eyebrow">(From spec to terminal)</p>
              <h2
                id="crm-wireframes-to-terminal"
                className="subhead-editorial mt-3"
              >
                Wireframes to live terminal
              </h2>
              <p className="body-text mt-4 text-text-secondary">
                Synthesis became wireframes. Wireframes became modules. Modules
                shipped inside the terminal environment used company-wide.
              </p>
            </div>

            <RotatingProductShowcase
              intervalMs={3500}
              aspectRatio="16 / 9"
              items={[
                {
                  src: `${ASSET_BASE}/02-wireframe-bi-view-ia-structure.png`,
                  alt: "BI View wireframe showing information architecture structure across modules",
                  label: "BI View · information architecture spec",
                },
                {
                  src: `${ASSET_BASE}/06-person-view-with-usage-chart.png`,
                  alt: "Person View module with live usage analytics chart embedded",
                  label: "Person View · usage analytics embedded",
                },
                {
                  src: `${ASSET_BASE}/04-bcrm-data-architecture-diagram.png`,
                  alt: "BCRM data architecture diagram showing high-level system relationships",
                  label: "BCRM · data architecture diagram",
                },
                {
                  src: `${ASSET_BASE}/pros-person-view-terminal-live.png`,
                  alt: "PROS Person View rendered live inside the Bloomberg terminal: Sales menu, Customer Intelligence, Terminal Assets navigation alongside live prospect data table",
                  label: "PROS Person View · live in terminal",
                },
              ]}
            />
          </section>
        </>
      }
      // The live results, word for word (Shawn's call, November 30,
      // 2026): every shorter result in the brief maps onto one of these.
      outcomeList={[
        {
          headline: "$1.5M+ in annual ROI",
          // November 24, 2026 (Shawn's copy): the figure now says how it was
          // counted. 8.5 minutes a day across 1,300 users is about 46,000
          // hours a year, so $1.5M needs only about $33 an hour loaded cost.
          description:
            "Measured from the screens users stopped going back and forth between, and how the flows differed by worker type: about 8.5 minutes a day, for 1,300 people, across a working year.",
        },
        {
          headline: "CRM and design system facelift",
          description:
            "Enabled cleaner scanability, quicker decision-making, and faster task completion across the rep experience.",
        },
        {
          headline: "UI refinements prioritized by friction cost",
          description:
            "Changes that reduced actual time-in-task rather than changes that looked good in isolation. The measures: fewer redundant screens, a streamlined platform with less technical debt, fewer clicks to task completion, and faster discovery of information.",
        },
        {
          headline: "Cross-functional liaison work",
          description:
            "Between R&D and development teams ensured that proposed changes were both feasible and prioritized correctly given the platform's technical constraints.",
        },
      ]}
      outcomesSummary="The important design decision was not to reinvent the terminal. It was to improve the tasks that mattered most within the environment employees already depended on."
      ctaHeadline="Working on a similar enterprise CRM challenge?"
      related={[
        {
          slug: "multi-brand-pharma-sales-tools",
          eyebrow: "Multi-Brand Design System · Veeva + Salesforce",
          title: "From 12 fragmented pharma sales tools to one scalable design system",
          description:
            "Adoption from 65% to 92%. 33 reusable components. A 40% reduction in search time during HCP conversations.",
          image: `/images/case-studies/02-multi-brand-pharma-sales-tools/01-hero-lead-brand-wireframe-to-product.png`,
        },
        {
          slug: "cancer-equality-app",
          eyebrow: "Chrysalis Initiative · Patient Experience",
          title: "A patient navigation platform for women facing bias in cancer care",
          description:
            "D&AD Pencil 2022 for Future Impact. Two-sided platform connecting patients with trained coaches and peer navigators.",
          image:
            "/images/case-studies/04-cancer-equality-app/01-hero-erase-the-line-campaign-poster.jpeg",
        },
      ]}
    />
  );
}
