import { GRAPHICS, LAYOUT } from '@/lib/book/script';

/**
 * The /sip infographics. Server-rendered SVG and HTML, drawn in their final
 * state so they read without JavaScript and with reduced motion. Motion.js
 * builds them once as they scroll into view (data-anim, data-draw, data-item).
 *
 * Every label is a piece of the script (GRAPHICS / LAYOUT in lib/book/script.js).
 * Drawings that repeat a sentence already on the page are aria-hidden.
 */

/* ---------- small line glyphs, one style: 24px grid, 1.75 stroke ---------- */

function Glyph({ children, size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`flex-none ${className}`}
    >
      {children}
    </svg>
  );
}

export const BookGlyph = (p) => (
  <Glyph {...p}>
    <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" />
    <path d="M12 6.5v13" />
  </Glyph>
);

export const PersonGlyph = (p) => (
  <Glyph {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5" />
  </Glyph>
);

export const DoctorGlyph = (p) => (
  <Glyph {...p}>
    <path d="M6 3.5v5a4 4 0 0 0 8 0v-5" />
    <path d="M10 12.5v2.5a4.5 4.5 0 0 0 9 0v-2" />
    <circle cx="19" cy="11" r="2" />
  </Glyph>
);

export const GearGlyph = (p) => (
  <Glyph {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5" />
  </Glyph>
);

export const NoMoneyGlyph = (p) => (
  <Glyph {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.6 8.4h4.8M9.6 10.9h4.8M9.6 8.4c3.1 0 3.1 5 0 5l3.4 3.2" />
    <path d="M5.5 18.5l13-13" />
  </Glyph>
);

export const PromiseGlyph = (p) => (
  <Glyph {...p}>
    <path d="M12 3.5 19 6v5.5c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6l7-2.5Z" />
    <path d="M9 12.2l2.2 2.2L15.5 10" />
  </Glyph>
);

export const FamilyGlyph = (p) => (
  <Glyph {...p}>
    <circle cx="8" cy="7.5" r="2.6" />
    <circle cx="16" cy="7.5" r="2.6" />
    <circle cx="12" cy="13.5" r="2" />
    <path d="M3.5 19c.5-3 2.2-4.8 4.5-4.8M20.5 19c-.5-3-2.2-4.8-4.5-4.8M9 20.5c.4-2 1.5-3.3 3-3.3s2.6 1.3 3 3.3" />
  </Glyph>
);

/** A closed loop with a dot on it: "the same way". */
export function LoopGlyph({ size = 44, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true" className={`flex-none ${className}`}>
      <circle cx="22" cy="22" r="15" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3 4" />
      <g className="sip-spin" data-spin>
        <circle cx="22" cy="7" r="3.5" fill="currentColor" />
      </g>
    </svg>
  );
}

/** The loop, broken open: a line leaves the circle. */
export function BreakoutGlyph({ size = 44, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true" className={`flex-none ${className}`}>
      <path d="M30 9.5A15 15 0 1 0 37 22" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="2" />
      <path d="M22 22h18M34 16l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="22" cy="22" r="3.5" fill="currentColor" />
    </svg>
  );
}

/* ---------------------------------- hero ---------------------------------- */

/** Deterministic pseudo-random numbers, so server and client draw the same sheet. */
function seeded(seed) {
  let x = seed;
  return () => {
    x = (x * 16807) % 2147483647;
    return x / 2147483647;
  };
}

/** A line of handwriting seen from arm's length: words of small humps and gaps. */
function scribble(x, y, len, seed, tall = 1) {
  const r = seeded(seed);
  const end = x + len;
  let cx = x;
  let d = '';
  while (cx < end - 10) {
    const wordEnd = Math.min(end, cx + 14 + r() * 34);
    d += `M${cx.toFixed(1)} ${y}`;
    while (cx < wordEnd) {
      const step = 3.6 + r() * 3.2;
      const h = (r() < 0.12 ? 9 : 3.5 + r() * 3.5) * tall;
      const down = r() < 0.08 ? 7 : 0;
      d += ` q${(step / 2).toFixed(1)} ${(-h * 2).toFixed(1)} ${step.toFixed(1)} 0`;
      if (down) d += ` q-1 ${down} 1.5 ${(down / 2).toFixed(1)}`;
      cx += step;
    }
    cx += 6 + r() * 5;
  }
  return d;
}

/**
 * Hero, desktop only: a page from a CA answer booklet, marked in red pen.
 * Roll-number boxes, a marks column, handwriting, a small ledger, the score
 * circled, and one ledger row circled as the same mistake. The red marks draw
 * on once after load (CSS). The two words on it are the script's own.
 */
export function AnswerSheet() {
  const ink = '#2c4466';
  const lines = [
    [92, 236, 11], [74, 252, 12], [74, 230, 13], [74, 176, 14],
    [92, 244, 15], [74, 214, 16],
  ];
  const after = [[74, 240, 32], [74, 150, 33]];
  // Handwritten digits in the roll-number boxes (x offset inside each box).
  const digits = [
    'M0 4l4-3v14', 'M-1 3c1-4 8-4 8 0 0 4-8 8-8 12h8', 'M-1 2h8l-5 6c4-1 6 2 5 5s-6 3-8 1',
    'M5 1l-6 9h9M5 5v10', 'M7 1H1l-1 6c3-2 8-1 8 3s-5 6-8 3', 'M0 3l4-3v14',
  ];
  return (
    <div className="sip-sheet-wrap" aria-hidden="true">
      <div className="sip-lamp" />
      <svg viewBox="-24 -20 448 572" className="sip-sheet" data-parallax>
        {/* the page underneath */}
        <rect x="0" y="0" width="400" height="520" rx="3" fill="#dfe6ec" transform="rotate(-4.5 200 260) translate(-6 8)" />
        {/* the page */}
        <rect x="0" y="0" width="400" height="520" rx="3" fill="#fbfcfd" />
        {/* header band: roll number boxes */}
        <rect x="0" y="0" width="400" height="66" fill="#eef2f6" />
        <path d="M0 66h400" stroke="#c4d0da" />
        <rect x="74" y="16" width="52" height="6" rx="3" fill="#9fb0bf" />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={74 + i * 19} y="30" width="16" height="20" rx="1.5" fill="#ffffff" stroke="#b5c3cf" />
        ))}
        {[2, 5, 4, 1, 3, 0].map((k, i) => (
          <path key={i} d={digits[k]} transform={`translate(${78 + i * 19} 34) scale(.85)`} fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        ))}
        {/* ruled lines, the red margin and the examiner's marks column */}
        {Array.from({ length: 15 }, (_, i) => (
          <path key={i} d={`M0 ${96 + i * 28}h400`} stroke="#d5dfe7" />
        ))}
        <path d="M58 66v454" stroke="#e4a29d" strokeWidth="1.5" />
        <path d="M338 66v454M342 66v454" stroke="#c4d0da" />
        {/* question numbers in the margin */}
        <path d="M26 88l4-2v12M40 98a2 2 0 1 0 .1 0" fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M24 314c2-4 10-4 10 0 0 4-10 8-10 12h10M42 326a2 2 0 1 0 .1 0" fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
        {/* the answer */}
        {lines.map(([x, w, seed], i) => (
          <path key={i} d={scribble(x, 92 + i * 28, w, seed)} fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" opacity=".85" />
        ))}
        {/* a small ledger: particulars, Dr, Cr */}
        <g stroke="#9fb0bf" fill="none">
          <rect x="74" y="262" width="250" height="88" />
          <path d="M74 282h250M220 262v88M272 262v88" />
        </g>
        <path d={scribble(80, 276, 40, 21, 0.7)} fill="none" stroke={ink} strokeWidth="1.3" strokeLinecap="round" />
        <path d="M232 274h28M284 274h28" stroke="#9fb0bf" strokeWidth="5" strokeLinecap="round" opacity=".5" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <path d={scribble(80, 300 + i * 22, 100 + ((i * 37) % 30), 22 + i, 0.8)} fill="none" stroke={ink} strokeWidth="1.4" strokeLinecap="round" opacity=".85" />
            <path d={scribble(i === 2 ? 282 : 228, 300 + i * 22, 30, 25 + i, 0.8)} fill="none" stroke={ink} strokeWidth="1.4" strokeLinecap="round" opacity=".85" />
          </g>
        ))}
        {after.map(([x, w, seed], i) => (
          <path key={i} d={scribble(x, 428 + i * 28, w, seed)} fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round" opacity=".85" />
        ))}

        {/* red pen: ticks in the marks column */}
        <path className="sip-pen" pathLength="1" d="M356 92l6 7 12-14" style={{ animationDelay: '0.9s' }} />
        <path className="sip-pen" pathLength="1" d="M356 148l6 7 12-14" style={{ animationDelay: '1s' }} />
        {/* a wavy underline under a line that lost marks */}
        <path className="sip-pen" pathLength="1" d="M74 212q6-5 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0" style={{ animationDelay: '1.15s' }} />
        <path className="sip-pen" pathLength="1" d="M356 200l14 14M370 200l-14 14" style={{ animationDelay: '1.3s' }} />
        {/* the ledger row, circled: the same mistake as last time */}
        <path
          className="sip-pen"
          pathLength="1"
          d="M70 334c30-14 230-16 262-4 18 8-4 20-120 22-90 2-150-4-146-14 2-6 22-10 46-11"
          style={{ animationDelay: '1.5s' }}
        />
        <path className="sip-pen" pathLength="1" d="M206 358c4 16 14 26 30 30m-9 1 9-1-4-8" style={{ animationDelay: '1.8s' }} />
        <text x="244" y="400" className="sip-pen-text" style={{ animationDelay: '2s' }}>
          {GRAPHICS.sameMistake}
        </text>
        <path className="sip-pen" pathLength="1" d="M356 316l14 14M370 316l-14 14" style={{ animationDelay: '1.65s' }} />
        {/* the score, circled, top right */}
        <path className="sip-pen" pathLength="1" d="M330 14c26-8 52 4 52 22s-24 28-46 24-30-20-20-34" style={{ animationDelay: '0.7s' }} />
        <text x="356" y="47" textAnchor="middle" className="sip-pen-text sip-pen-score" style={{ animationDelay: '0.85s' }}>
          {GRAPHICS.score}
        </text>
        {/* paper clip */}
        <path
          d="M30 -14v52a10 10 0 0 0 20 0V-4a6 6 0 0 0-12 0v38"
          fill="none"
          stroke="#8796a5"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* ------------------------------------ S2 ----------------------------------- */

/** Two places marks get lost. The second one, the three-hour paper, is highlighted. */
export function TwoPlaces() {
  return (
    <div aria-hidden="true" className="sip-two" data-anim="stagger">
      <div className="sip-two-card" data-item>
        <div className="sip-two-icon">
          <BookGlyph size={28} />
        </div>
        <p className="sip-two-text">{LAYOUT.box1}</p>
        <p className="sip-two-tag">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {LAYOUT.box1Tag}
        </p>
      </div>
      <div className="sip-two-card sip-two-hl" data-item>
        <div className="sip-two-icon">
          {/* three hours on a clock face: the arc sweeps from 12 to 3 */}
          <svg width="40" height="40" viewBox="0 0 40 40" data-anim="draw">
            <circle cx="20" cy="20" r="15" fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth="2" />
            <path data-draw d="M20 5a15 15 0 0 1 15 15" fill="none" stroke="#5aa9ec" strokeWidth="4" strokeLinecap="round" />
            <path d="M20 20V11M20 20h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <p className="sip-two-text">{LAYOUT.box2}</p>
        <p className="sip-two-tag sip-two-tag-alert">
          <span className="sip-pulse" />
          {LAYOUT.box2Tag}
        </p>
      </div>
    </div>
  );
}

/** "It gives you 46 out of 100. It doesn't tell you which question cost you..." */
export function ScoreCard() {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div aria-hidden="true" className="sip-score" data-anim="ring stagger">
      <div className="sip-score-ring">
        <svg viewBox="0 0 128 128" width="128" height="128">
          <circle cx="64" cy="64" r={r} fill="none" stroke="rgba(228,233,236,.14)" strokeWidth="10" />
          <circle
            data-ring
            cx="64"
            cy="64"
            r={r}
            fill="none"
            stroke="#e05a4f"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - 0.46)}
            style={{ '--ring-full': c }}
            transform="rotate(-90 64 64)"
          />
        </svg>
        <p className="sip-score-num">
          <span data-count="46">{GRAPHICS.score}</span>
          <span className="sip-score-of">{GRAPHICS.scoreOf}</span>
        </p>
      </div>
      <ul className="sip-score-reasons">
        {GRAPHICS.scoreReasons.map((t) => (
          <li key={t} data-item>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The loop: study harder, same method, same blind spot, same result, and
 * round again. The page's one big motion: as you scroll past it, a red dot
 * goes round twice and each step lights up as the dot passes (Motion.js,
 * data-loop). Without JavaScript it is drawn still.
 */
export function Loop() {
  const [top, right, bottom, left] = GRAPHICS.loop;
  // Chevrons between the nodes, pointing clockwise.
  const arrows = [45, 135, 225, 315];
  return (
    <div aria-hidden="true" className="sip-loop" data-anim="draw stagger" data-loop>
      <svg viewBox="0 0 300 300" className="sip-loop-svg">
        <circle data-draw cx="150" cy="150" r="104" fill="none" stroke="rgba(228,233,236,.32)" strokeWidth="2" />
        {arrows.map((a) => (
          <g key={a} transform={`rotate(${a} 150 150)`}>
            <path d="M144 40l8 6-8 6" fill="none" stroke="#e4e9ec" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <g data-loop-dot>
          <circle cx="150" cy="46" r="7" fill="#e05a4f" />
          <circle cx="150" cy="46" r="14" fill="#e05a4f" fillOpacity=".22" />
        </g>
      </svg>
      <span className="sip-loop-node sip-loop-top" data-fade data-node={0}>
        {top}
      </span>
      <span className="sip-loop-node sip-loop-right" data-fade data-node={90}>
        {right}
      </span>
      <span className="sip-loop-node sip-loop-bottom" data-fade data-node={180}>
        {bottom}
      </span>
      <span className="sip-loop-node sip-loop-left" data-fade data-node={270}>
        {left}
      </span>
      <span className="sip-loop-centre">{GRAPHICS.loopCentre}</span>
    </div>
  );
}

/* ------------------------------------ S3 ----------------------------------- */

/**
 * What you leave the call with, as a sheet of ruled paper you keep. Real text
 * (the script's list); the ticks draw in one by one, then the stamp lands.
 */
export function TakeawaySheet({ intro, items }) {
  return (
    <div className="sip-takeaway" data-anim="draw stagger stamp">
      <p className="sip-takeaway-head">{intro}</p>
      <ul className="sip-takeaway-list">
        {items.map((t) => (
          <li key={t} data-item>
            <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" className="sip-tickbox">
              <rect x="2" y="2" width="22" height="22" rx="4" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth="1.75" />
              <path data-draw d="M7 13.5l4 4 8-9" fill="none" stroke="#1273c2" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{t}</span>
          </li>
        ))}
      </ul>
      <span className="sip-stamp" aria-hidden="true" data-stamp>
        <span>{GRAPHICS.stamp}</span>
      </span>
    </div>
  );
}

/* ------------------------------------ S4 ----------------------------------- */

/** OPD: one lecture fanning out to a crowd. Surgical team: a ring of people around one student. */
export function ClinicCompare({ opd, surgical }) {
  const crowd = [];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 9; col++) crowd.push([22 + col * 22, 92 + row * 18]);
  const ring = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
    return [110 + Math.cos(a) * 62, 82 + Math.sin(a) * 52];
  });
  return (
    <div className="sip-clinic">
      <figure className="sip-clinic-card" data-anim="draw">
        <svg viewBox="0 0 220 150" aria-hidden="true" className="sip-clinic-svg">
          {crowd.map(([x, y], i) => (
            <path key={`l${i}`} data-draw d={`M110 36L${x} ${y - 5}`} stroke="#b9c4cd" strokeWidth="1" />
          ))}
          {crowd.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.5" fill="#9aa6b0" />
          ))}
          <circle cx="110" cy="28" r="12" fill="#6a6e70" />
        </svg>
        <div className="sip-clinic-labels" aria-hidden="true">
          <span>{GRAPHICS.opdHub}</span>
          <span>{GRAPHICS.opdCrowd}</span>
        </div>
        <figcaption className="sip-clinic-text">{opd}</figcaption>
      </figure>
      <figure className="sip-clinic-card sip-clinic-hl" data-anim="draw">
        <svg viewBox="0 0 220 150" aria-hidden="true" className="sip-clinic-svg">
          {ring.map(([x, y], i) => (
            <path key={`l${i}`} data-draw d={`M${x} ${y}L110 82`} stroke="#7fb4e2" strokeWidth="1.5" />
          ))}
          <ellipse cx="110" cy="82" rx="62" ry="52" fill="none" stroke="#1273c2" strokeOpacity=".25" strokeDasharray="3 5" />
          {ring.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="8" fill="#1273c2" />
          ))}
          <circle cx="110" cy="82" r="15" fill="#102030" />
          <circle cx="110" cy="82" r="21" fill="none" stroke="#1273c2" strokeWidth="2" />
        </svg>
        <div className="sip-clinic-labels" aria-hidden="true">
          <span>{GRAPHICS.teamHub}</span>
          <span>{GRAPHICS.teamRing}</span>
        </div>
        <figcaption className="sip-clinic-text">{surgical}</figcaption>
      </figure>
    </div>
  );
}

/**
 * EMT: a mistake log. Each row is a mistake (grey bars, not words), why it
 * happened, and whether it came back: red while it keeps coming back, a blue
 * tick once it stops.
 */
export function MistakeLog() {
  const rows = [
    { w: [70, 46], marks: ['x', 'x', 'ok'] },
    { w: [54, 62], marks: ['x', 'ok'] },
    { w: [78, 40], marks: ['x', 'x', 'x', 'ok'] },
    { w: [48, 56], marks: ['ok'] },
  ];
  const [c1, c2, c3] = GRAPHICS.logCols;
  return (
    <div aria-hidden="true" className="sip-log" data-anim="stagger">
      <p className="sip-log-title">{LAYOUT.emtLabel}</p>
      <div className="sip-log-grid sip-log-headrow">
        <span>{c1}</span>
        <span>{c2}</span>
        <span>{c3}</span>
      </div>
      {rows.map((r, i) => (
        <div key={i} className="sip-log-grid sip-log-row" data-item>
          <span className="sip-log-bar" style={{ width: `${r.w[0]}%` }} />
          <span className="sip-log-bar sip-log-bar-soft" style={{ width: `${r.w[1]}%` }} />
          <span className="sip-log-marks">
            {r.marks.map((m, j) =>
              m === 'x' ? (
                <span key={j} className="sip-log-x" />
              ) : (
                <svg key={j} width="18" height="18" viewBox="0 0 18 18" className="text-hls-signal">
                  <path d="M3.5 9.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
            )}
          </span>
        </div>
      ))}
      <p className="sip-log-end">{GRAPHICS.logEnd}</p>
    </div>
  );
}

/** The team line as a roster: the lead, six CAs, a doctor and an IITian. */
export function TeamRoster() {
  const [lead, cas, doctor, iitian] = LAYOUT.teamStats;
  return (
    <ul aria-hidden="true" className="sip-roster" data-anim="stagger">
      <li data-item className="sip-roster-lead">
        <span className="sip-roster-icon">
          <PersonGlyph size={26} />
        </span>
        <span>{lead}</span>
      </li>
      <li data-item>
        <span className="sip-roster-six">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} />
          ))}
        </span>
        <span>{cas}</span>
      </li>
      <li data-item>
        <span className="sip-roster-icon">
          <DoctorGlyph size={24} />
        </span>
        <span>{doctor}</span>
      </li>
      <li data-item>
        <span className="sip-roster-icon">
          <GearGlyph size={24} />
        </span>
        <span>{iitian}</span>
      </li>
    </ul>
  );
}

/**
 * Prashant: twelve attempts, then the thirteenth. The second meter shows 8 of
 * the 12 at 175+ as a share, not which attempts they were.
 */
export function AttemptsTimeline() {
  const [attempts, scored, cleared] = LAYOUT.prashantStats;
  return (
    <div aria-hidden="true" className="sip-attempts" data-anim="stagger">
      <div className="sip-attempts-track">
        {Array.from({ length: 13 }, (_, i) => (
          <span key={i} data-item className={i === 12 ? 'sip-attempt sip-attempt-win' : 'sip-attempt'} />
        ))}
      </div>
      <div className="sip-attempts-labels">
        <span>{attempts}</span>
        <span className="sip-attempts-win">{cleared}</span>
      </div>
      <div className="sip-meter">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={i < 8 ? 'sip-meter-on' : ''} />
        ))}
      </div>
      <p className="sip-meter-label">{scored}</p>
    </div>
  );
}

/* ------------------------------------ S5 ----------------------------------- */

/** Free this admission season, until classes begin. Then the slot isn't there. */
export function SeasonTrack({ season }) {
  return (
    <div aria-hidden="true" className="sip-season" data-anim="bar">
      <div className="sip-season-line">
        <span className="sip-season-on" data-bar />
        <span className="sip-season-mark" />
        <span className="sip-season-off" />
      </div>
      <div className="sip-season-labels">
        <span className="sip-season-a">{season}</span>
        <span className="sip-season-b">{GRAPHICS.seasonEnd}</span>
        <span className="sip-season-c">{GRAPHICS.seasonAfter}</span>
      </div>
    </div>
  );
}
