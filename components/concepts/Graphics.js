import { C } from './content';

/**
 * Drawings for the concept pages. Static SVG, server-rendered; Motion.js
 * animates them through their data-m hooks. Colours come from CSS classes,
 * so the same drawing works on white and on navy.
 */

const ROLES = ['lead', 'ca', 'ca', 'ca', 'doctor', 'iit', 'ca', 'ca', 'ca'];
const RING = 186;

function Bust({ role }) {
  return (
    <>
      <circle r="36" className="cx-fig-bg" />
      <g clipPath="url(#cx-bust)">
        <circle cy="-7" r="11.5" className="cx-fig" />
        <path d="M-22 30Q-22 8 0 8Q22 8 22 30Z" className="cx-fig" />
        {role === 'doctor' && <path d="M-9 9.5q-3 13 6 15m12-15q3 13-6 15" className="cx-fig-line" />}
      </g>
      {role === 'ca' && (
        <g transform="translate(24 -26)">
          <rect x="-17" y="-11" width="34" height="22" rx="11" className="cx-badge" />
          <text className="cx-badge-t" textAnchor="middle" y="4.5">
            CA
          </text>
        </g>
      )}
      {role === 'iit' && (
        <g transform="translate(26 -26)">
          <rect x="-19" y="-11" width="38" height="22" rx="11" className="cx-badge" />
          <text className="cx-badge-t" textAnchor="middle" y="4.5">
            IIT
          </text>
        </g>
      )}
      {role === 'doctor' && (
        <g transform="translate(24 -26)">
          <circle r="12" className="cx-badge" />
          <path d="M0-6v12M-6 0h12" className="cx-badge-plus" />
        </g>
      )}
    </>
  );
}

/** "One student, a full team": the reader in the middle, the nine people of HLS around them. */
export function TeamRing() {
  const pos = ROLES.map((_, i) => {
    const a = ((-90 + i * 40) * Math.PI) / 180;
    return [Math.round(Math.cos(a) * RING), Math.round(Math.sin(a) * RING)];
  });
  return (
    <svg viewBox="-260 -260 520 520" className="cx-team-svg" aria-hidden="true">
      <defs>
        <clipPath id="cx-bust">
          <circle r="35" />
        </clipPath>
        <clipPath id="cx-lead">
          <circle r="44" />
        </clipPath>
      </defs>
      {pos.map(([x, y], i) => (
        <path key={`s${i}`} d={`M${x * 0.27} ${y * 0.27}L${x * 0.78} ${y * 0.78}`} pathLength="1" className="cx-spoke" data-spoke="" />
      ))}
      <g data-hub="">
        <circle r="48" className="cx-hub" />
        <text className="cx-hub-t" textAnchor="middle" y="7">
          {C.why.roles.student}
        </text>
      </g>
      {pos.map(([x, y], i) => (
        <g key={`m${i}`} transform={`translate(${x} ${y})`} data-member="" data-x={x} data-y={y}>
          {ROLES[i] === 'lead' ? (
            <>
              <circle r="48" className="cx-lead-ring" />
              <image href="/book/sip/himakanth-320.jpg" x="-44" y="-50" width="88" height="110" preserveAspectRatio="xMidYMin slice" clipPath="url(#cx-lead)" />
            </>
          ) : (
            <Bust role={ROLES[i]} />
          )}
        </g>
      ))}
    </svg>
  );
}

/** Coaching as an OPD: one lecture at the top, rows of students below. */
export function Opd() {
  const dots = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) dots.push([22 + c * 34, 92 + r * 20]);
  return (
    <svg viewBox="0 0 320 170" className="cx-opd-svg" aria-hidden="true">
      {dots
        .filter((_, i) => i < 9)
        .map(([x], i) => (
          <path key={i} d={`M160 34L${x} 86`} className="cx-opd-line" />
        ))}
      <circle cx="160" cy="26" r="18" className="cx-opd-hub" />
      {dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="5.5" className="cx-opd-dot" />
      ))}
    </svg>
  );
}

/** Marks travel down and split into the two places they get lost. */
export function Split() {
  const dots = [];
  for (let side = 0; side < 2; side++)
    for (let i = 0; i < 12; i++) {
      const c = i % 4;
      const r = Math.floor(i / 4);
      dots.push({ x: (side ? 450 : 150) + (c - 1.5) * 20, y: 150 + r * 18, side });
    }
  // Interleave sides so the stream alternates left and right.
  const order = dots.map((_, i) => (i % 2 ? dots[12 + (i >> 1)] : dots[i >> 1]));
  return (
    <svg viewBox="0 0 600 200" className="cx-split-svg" aria-hidden="true" data-m="split">
      <path d="M300 0V70C300 110 150 100 150 140M300 70C300 110 450 100 450 140" className="cx-split-path" />
      {order.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="6.5" data-dot="" data-x={d.x} data-y={d.y} className={d.side ? 'cx-dot-b' : 'cx-dot-a'} />
      ))}
    </svg>
  );
}

/** Twelve attempts crossed out, the 13th cleared. */
export function Attempts() {
  const s = C.story;
  return (
    <div className="cx-attempts" data-m="attempts" role="img" aria-label={`${s.attempts}, ${s.over}, ${s.cleared}`}>
      <p className="cx-attempts-n" aria-hidden="true">
        <small>{C.loop.attempt}</small>
        <span data-n="">13</span>
      </p>
      <ol className="cx-attempts-row" aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => (
          <li key={i} className={i === 12 ? 'is-win' : ''} data-win={i === 12 ? '' : undefined}>
            <svg viewBox="0 0 24 24">
              {i < 12 ? (
                <>
                  <circle cx="12" cy="12" r="10.5" className="cx-att-ring" />
                  <path d="M8 8l8 8M16 8l-8 8" pathLength="1" className="cx-att-x" data-x="" />
                </>
              ) : (
                <g>
                  <circle cx="12" cy="12" r="11.5" className="cx-att-win" />
                  <path d="M7 12.5l3.5 3.5L17 9" className="cx-att-tick" />
                </g>
              )}
            </svg>
            <span>{i + 1}</span>
          </li>
        ))}
      </ol>
      <div className="cx-attempts-foot" aria-hidden="true">
        <p>
          <strong>{s.attempts}</strong>
          <span>{s.over}</span>
        </p>
        <p className="cx-attempts-win">{s.cleared}</p>
      </div>
    </div>
  );
}

/** A red-pen stroke: struck price, underline or circle. Draws in on scroll. */
export function Pen({ kind = 'strike', delay }) {
  const d = {
    strike: 'M2 33C60 29 130 25 198 21',
    under: 'M2 8c40-5 90-7 196-3',
    circle: 'M14 30C16 12 80 5 130 7c44 2 64 12 62 24-2 14-56 20-110 18C36 47 6 40 12 24 16 14 30 10 44 9',
  }[kind];
  return (
    <svg viewBox={kind === 'under' ? '0 0 200 12' : '0 0 200 56'} preserveAspectRatio="none" className={`cx-pen cx-pen-${kind}`} aria-hidden="true">
      <path d={d} pathLength="1" data-m="draw" data-delay={delay} />
    </svg>
  );
}
