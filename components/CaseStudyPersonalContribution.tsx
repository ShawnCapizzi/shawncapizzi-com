import type { ReactNode } from "react";

/**
 * CaseStudyPersonalContribution (November 30, 2026 case study refinement).
 * "What I brought to the work": a short, first-person note on how Shawn
 * worked on this project, in the main reading flow (never an accordion,
 * never hidden behind hover). Omit it when there is no true story to tell.
 *
 * Visually it sits below the defining insight in the hierarchy: the
 * statement takes the card-title size (20 / 24px, `.personal-statement`)
 * against the insight's 30 / 39px, with no hash rule, no colored panel, and
 * no icon. An optional `aside` (one authentic project image) sits beside it
 * so the note lands next to the evidence it describes.
 */
export function CaseStudyPersonalContribution({
  id = "what-i-brought",
  statement,
  body,
  aside,
  joined = false,
}: {
  /** True when it continues How I solved it directly: no rule above, and
   *  it opens at the tight gap (.section-joined). */
  joined?: boolean;
  id?: string;
  /** One short line, the heading. */
  statement: ReactNode;
  /** Paragraphs, about 50 to 100 words in all. */
  body: ReactNode[];
  /** Optional authentic image or artifact shown beside the note. */
  aside?: ReactNode;
}) {
  const note = (
    <div className="max-w-3xl">
      <p className="eyebrow">What I brought to the work</p>
      <h2 id={id} className="card-title personal-statement text-text-primary text-balance">
        {statement}
      </h2>
      <div className="prose-block text-text-secondary">
        {body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
    </div>
  );

  return (
    <section
      className={
        joined
          ? "section section-joined"
          : "section border-t border-border-subtle"
      }
      aria-labelledby={id}
    >
      <div className="max-w-content mx-auto px-6 md:px-8 lg:px-12">
        {aside ? (
          // Joined, the aside tops out with the label, so it never sits
          // closer to the paragraph above than the note does.
          <div
            className={`split-grid grid-cols-1 lg:grid-cols-2 ${
              joined ? "items-start" : "items-center"
            }`}
          >
            {note}
            <div>{aside}</div>
          </div>
        ) : (
          note
        )}
      </div>
    </section>
  );
}
