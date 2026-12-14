import { GRAPHICS, LAYOUT } from '@/lib/book/script';

/**
 * EMT method as four steps on one line: mistake, why it happened, whether it
 * came back, and "We stop when it stops." The line fills as the visitor
 * scrolls past (Motion.js, data-fill); each step lights up as the fill
 * reaches it. Vertical on phones.
 */
export default function Stepper() {
  const steps = [...GRAPHICS.logCols, GRAPHICS.logEnd];
  return (
    <div className="v4-steps" data-fill>
      <p className="v4-steps-title">{LAYOUT.emtLabel}</p>
      <div className="v4-steps-track" aria-hidden="true">
        <span className="v4-steps-line" data-fill-line />
      </div>
      <ol>
        {steps.map((t, i) => (
          <li key={t} className={i === steps.length - 1 ? 'v4-step v4-step-end' : 'v4-step'} data-step={i}>
            <span className="v4-step-dot" aria-hidden="true">
              {i + 1}
            </span>
            <span className="v4-step-label">{t}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
