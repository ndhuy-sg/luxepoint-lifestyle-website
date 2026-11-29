export const nextSteps = [
  "Alignment on Business & Technical Scope",
  "Commercial Discussion & Contracting",
  "Deployment Planning",
];

/** The three engagement steps, as numbered pills. */
export default function NextSteps({ variant = "pill" }: { variant?: "pill" | "card" | "stack" }) {
  return (
    <ol className={`steps steps--${variant}`}>
      {nextSteps.map((step, i) => (
        <li key={step} className={`steps__item steps__item--${i + 1}`}>
          <span className="steps__num" aria-hidden="true">
            {i + 1}
          </span>
          <span className="steps__label">
            <span className="sr-only">Step {i + 1}: </span>
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
