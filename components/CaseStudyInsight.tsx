import type { ReactNode } from "react";

/**
 * CaseStudyInsight (November 30, 2026 case study refinement). The one line a
 * case study is built around, set large so a reader skimming the page
 * gets the story from it. One per case study, never more.
 *
 * Three variants, chosen per project by what its evidence is:
 *   - "statement": a strategic realization or defining decision.
 *   - "metric":    a verified number with a short label and context.
 *   - "visual":    a statement beside an authentic project image or
 *                  prototype (passed in as `media`).
 *
 * Type comes from `.insight-statement` and `.insight-metric` in
 * app/globals.css, which reuse the page H1 sizes (30 / 39px) at a lighter
 * weight, so the insight reads as editorial and the H1 keeps the top of
 * the hierarchy. It carries the hash rule (`.thesis-line`), the site's mark
 * for a line worth remembering. The statement is the section's H2, so the
 * page outline reads as the story; it never creates a second H1.
 */

type Common = {
  /** Anchor and heading id. */
  id?: string;
  /** Small mono label above the statement, e.g. "The defining decision". */
  eyebrow?: string;
  /** Optional sentence under the statement. */
  context?: ReactNode;
};

export type CaseStudyInsightProps =
  | (Common & { variant: "statement"; statement: ReactNode })
  | (Common & {
      variant: "metric";
      metric: string;
      label: string;
      /** How a screen reader should say the metric when its symbols would
       *  read badly aloud: "~50%" is spoken as "About 50%". */
      metricSpoken?: string;
    })
  | (Common & {
      variant: "visual";
      statement: ReactNode;
      /** The authentic image, frame, or prototype shown beside it. */
      media: ReactNode;
    });

export function CaseStudyInsight(props: CaseStudyInsightProps) {
  const id = props.id ?? "defining-insight";

  const heading =
    props.variant === "metric" ? (
      <h2 id={id} className="thesis-line">
        {props.metricSpoken ? (
          <span className="insight-metric">
            <span aria-hidden="true">{props.metric}</span>
            <span className="sr-only">{props.metricSpoken}</span>
          </span>
        ) : (
          <span className="insight-metric">{props.metric}</span>
        )}{" "}
        <span className="insight-metric-label">{props.label}</span>
      </h2>
    ) : (
      <h2 id={id} className="insight-statement thesis-line">
        {props.statement}
      </h2>
    );

  const context = props.context && (
    <p className="lead-text text-text-secondary max-w-2xl text-pretty">
      {props.context}
    </p>
  );

  // The metric variant sets its context in a second column, bottom-aligned
  // with the label, so the number stands apart from the body copy. On a
  // phone the columns stack at the split gap (40px).
  if (props.variant === "metric") {
    return (
      <section
        className="section insight-glow border-t border-border-subtle"
        aria-labelledby={id}
      >
        <div className="max-w-content mx-auto px-6 md:px-8 lg:px-12">
          <div className="split-grid grid-cols-1 lg:grid-cols-2 lg:items-end">
            <div>
              {props.eyebrow && <p className="eyebrow">{props.eyebrow}</p>}
              {heading}
            </div>
            {context}
          </div>
        </div>
      </section>
    );
  }

  const text = (
    <div className="max-w-4xl">
      {props.eyebrow && <p className="eyebrow">{props.eyebrow}</p>}
      {heading}
      {context}
    </div>
  );

  return (
    <section
      className="section insight-glow border-t border-border-subtle"
      aria-labelledby={id}
    >
      <div className="max-w-content mx-auto px-6 md:px-8 lg:px-12">
        {props.variant === "visual" ? (
          <div className="split-grid grid-cols-1 lg:grid-cols-2 items-center">
            {text}
            <div>{props.media}</div>
          </div>
        ) : (
          text
        )}
      </div>
    </section>
  );
}
