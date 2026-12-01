import { CaseStudyLayout } from "@/components/CaseStudyLayout";
import { CaseStudyCarousel } from "@/components/CaseStudyCarousel";
import Image from "next/image";
import { caseStudyGraph, pageMetadata } from "@/lib/seo";

const META = {
  path: "/work/vui-voice-pill-tracker",
  title: "VUI Pill Tracker: Voice Design for Healthcare Adherence",
  description:
    "An early voice-first design exploration for medication adherence, built as an Alexa Skill in 2018: proof of the conversational-design practice now underneath every AI agent and chatbot engagement.",
  image: {
    url: "/images/og/vui-voice-pill-tracker.jpg",
    width: 1200,
    height: 630,
    alt: "VUI Pill Tracker: Voice Design for Healthcare Adherence, a case study by Shawn Capizzi",
  },
};

export const metadata = pageMetadata({ ...META, type: "article" });

const ASSET_BASE = "/images/case-studies/06-vui-voice-pill-tracker";
const VIDEO_BASE = "/videos";

export default function Page() {
  return (
    <CaseStudyLayout
      structuredData={caseStudyGraph(META)}
      eyebrow="(Case Study)"
      title="VUI Pill Tracker: Designing medication support without a screen"
      subtitle="An early voice-interface prototype exploring medication adherence through conversational interaction on Amazon Alexa."
      heroImage={`${ASSET_BASE}/00-hero-echo-device.jpg`}
      heroImageAlt="An Amazon Echo smart speaker, the platform the VUI Pill Tracker Alexa Skill was built and tested on in 2017–2018."
      heroVideo={{
        src: `${VIDEO_BASE}/pill-tracker-vui-demo.mp4`,
        poster: `${ASSET_BASE}/01-vui-demo-poster.jpg`,
        ariaLabel:
          "Demo walkthrough of the VUI Pill Tracker Alexa Skill prototype: setting a daily medication reminder, querying status, and confirming a dose entirely by voice.",
      }}
      metadata={[
        { label: "ROLE", value: "Concept, VUI design, prototyping, testing" },
        { label: "YEAR", value: "2017–2018" },
        {
          label: "CAPABILITIES",
          value:
            "Conversational design · Intent modeling · Dialog mapping · Prototyping · Usability testing",
        },
        {
          label: "STACK",
          value: "Alexa Skills Kit · SaySpring / Adobe XD · Sketch · Whiteboarding",
        },
      ]}
      headings={{
        challenge: "The challenge",
        contribution: "My contribution",
        results: "The outcome",
      }}
      challenge={[
        "Medication reminders typically depend on people remembering to interact with an app or screen. Voice presented an opportunity to explore a more natural, hands-free interaction.",
      ]}
      // The brief: "Preserve the original hand-drawn conversation map. Place
      // the defining statement near that artifact."
      insight={{
        variant: "visual",
        eyebrow: "The defining principle",
        statement:
          "Design the conversation before the interface. Design the recovery before the success.",
        media: (
          <Image
            src={`${ASSET_BASE}/02-vui-dialog-chart.jpg`}
            alt="Hand-mapped Voice User Interface dialog chart for the Pill Tracker Alexa Skill, showing user utterance, identified intent, conditions of response, device-specific responses, and conversation follow-up across three branches."
            width={590}
            height={308}
            sizes="(min-width: 1024px) 590px, 100vw"
            className="w-full max-w-[590px] h-auto block mx-auto rounded-xl"
          />
        ),
      }}
      contribution={
        <>
          <p>
            I designed the conversational architecture for a voice-based
            medication tracker, mapping user intents, utterances, dialog
            flows, response conditions, and error-recovery paths.
          </p>
          <p>
            I created and tested a working prototype using the Alexa Skills
            environment and SaySpring, exploring how people could set
            reminders, check medication status, and confirm doses through
            spoken interaction.
          </p>
        </>
      }
      personal={{
        placement: "afterContribution",
        statement: "I learn a lot by watching where my assumptions break.",
        body: [
          "When I started designing this Alexa prototype, there wasn’t a well-established playbook for voice interaction. I mapped conversations by hand, built the prototype, and tested it with people.",
          "One of the most revealing moments was watching what happened when the system misunderstood someone. That’s where the real design questions appeared.",
          "I enjoy that kind of exploration. It challenges what I think I know and helps me become a better designer long before a solution reaches production.",
        ],
      }}
      processCarousel={
        <CaseStudyCarousel
          eyebrow="(Process)"
          heading="The walk-through"
          slides={[
            // ─── Slide 1: COMPANION SCREENS (stacked mobile pair) ────
            {
              tag: "COMPANION SCREENS",
              title: "When the user does want a screen",
              body:
                "Voice is the primary modality, but a pill reminder also needs a moment of considered setup. I designed the companion mobile flow for configuring daily reminders, refill schedules, and account-level preferences, then handed the alerting back to voice and SMS. The screen and the voice channel shared one state model: anything you configured by tapping was referenceable by asking, and vice versa. That handoff is where most voice products fail, and where the design work actually lives.",
              media: (
                <div className="flex flex-col gap-4 lg:gap-5 w-full">
                  <div
                    style={{
                      borderRadius: "8px",
                      overflow: "hidden",
                      border: "1px solid rgba(255,255,255,0.08)",
                      background: "#fff",
                      boxShadow:
                        "0 8px 20px -6px rgba(0,0,0,0.35), 0 18px 40px -16px rgba(0,0,0,0.5)",
                    }}
                  >
                    <Image
                      src={`${ASSET_BASE}/03-pill-reminder-setup-mobile.jpg`}
                      alt="Three iPhone screens for the Pill Tracker companion app: daily pill and refill reminder configuration, alert setup with email and SMS, and an Alert Notice Sent confirmation."
                      width={1500}
                      height={900}
                      style={{ width: "100%", height: "auto", display: "block" }}
                    />
                  </div>

                  <div
                    style={{
                      borderRadius: "8px",
                      overflow: "hidden",
                      border: "1px solid rgba(255,255,255,0.08)",
                      background: "#fff",
                      boxShadow:
                        "0 8px 20px -6px rgba(0,0,0,0.35), 0 18px 40px -16px rgba(0,0,0,0.5)",
                    }}
                  >
                    <Image
                      src={`${ASSET_BASE}/04-profile-and-alert-settings.jpg`}
                      alt="Three iPhone screens for the Pill Tracker user profile: default profile with editable fields, Edit Alert Screen toggling alerts on/off with cadence and time zone, and a fuller Edit Alert Screen with email and SMS alert configuration."
                      width={1500}
                      height={900}
                      style={{ width: "100%", height: "auto", display: "block" }}
                    />
                  </div>
                </div>
              ),
            },

            // ─── Slide 2: RESEARCH (whiteboard session) ─────────────
            {
              tag: "RESEARCH",
              title: "Watching humans talk to a machine",
              body:
                "The SaySpring prototype let me run early conversational tests with real participants. We worked through utterances, watched where people hesitated, listened for the moments they tried to interrupt the skill mid-sentence, and noted every spot a screen would have rescued them but voice couldn\u2019t. It\u2019s impossible to overstate how much faster you learn voice design by sitting next to someone trying to use voice. Every \u201Cwait, what?\u201D is a redesign brief, a habit I still bring to every conversational engagement.",
              image: `${ASSET_BASE}/05-user-research-session.jpg`,
              imageAlt:
                "A whiteboard research session with four people standing around sticky notes mapping conversational flows during VUI Pill Tracker testing.",
            },
          ]}
        />
      }
      outcomeList={[
        {
          headline: "A working VUI prototype, in 2018",
          description:
            "Concept, dialog tree, intents and utterances, prototype, and live user testing, completed before voice design was a discipline anyone was hiring for. Built to learn the medium, not to ship a product.",
        },
        {
          headline: "Conversational-design fluency that carries forward",
          description:
            "The same principles (user request / system response, repair patterns, always reminding the user what\u2019s possible) now underpin every AI agent, chatbot, and conversational interface engagement I work on. Voice was the strictest teacher.",
        },
        {
          headline: "Hands-on at the frontier of an emerging modality",
          description:
            "Alexa Skills hit their first major adoption inflection in 2017\u20132018. Designing in that window meant working through ambiguity: no patterns, no playbooks, no precedent.",
        },
        {
          headline: "Healthcare-specific voice design, before it was a category",
          description:
            "Medication adherence was an obvious unmet need; whether voice could meaningfully serve it was not. The exploration mapped both the promise and the limits of voice for healthcare, lessons that remain directly relevant to AI-driven patient support today.",
        },
      ]}
      ctaHeadline="Working on a conversational interface, an AI agent, or a chatbot in healthcare?"
      related={[
        {
          slug: "ai-native-product-design-lab",
          eyebrow: "Solo · AI Native Design Lab",
          title: "Building an AI-native product design lab",
          description:
            "Production software shipped solo, working prototypes, a Figma plugin, and an AI advisory practice grounded in hands-on building.",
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
