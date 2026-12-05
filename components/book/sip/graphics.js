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

/**
 * An answer script under the desk lamp, marked in red pen. Shapes only, no
 * words: it shows the call's job ("we go through your attempt with you, paper
 * by paper"). Desktop only; the red pen draws once on load (CSS, no JS).
 */
export function AnswerSheet() {
  const rows = [
    [86, 230], [86, 268], [86, 196], [86, 250], [104, 214], [104, 180],
    [86, 262], [86, 228], [86, 150], [104, 236], [104, 202], [86, 244],
  ];
  return (
    <div className="sip-sheet-wrap" aria-hidden="true">
      <div className="sip-lamp" />
      <svg viewBox="0 0 400 500" className="sip-sheet" data-parallax>
        <defs>
          <pattern id="sip-rule" width="400" height="28" patternUnits="userSpaceOnUse">
            <path d="M0 27.5h400" stroke="#c9d6e0" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="400" height="500" rx="3" fill="#f7f9fb" />
        <rect x="0" y="64" width="400" height="436" fill="url(#sip-rule)" />
        <path d="M64 0v500" stroke="#e4a29d" strokeWidth="1.5" />
        {/* header block */}
        <rect x="86" y="24" width="120" height="10" rx="5" fill="#9fb0bf" />
        <rect x="86" y="42" width="72" height="8" rx="4" fill="#c4d0da" />
        {/* the writing */}
        {rows.map(([x, w], i) => (
          <rect key={i} x={x} y={78 + i * 28} width={w} height="8" rx="4" fill={i % 4 === 3 ? '#b8c6d2' : '#a9b9c7'} />
        ))}
        {/* margin marks: ticks and a cross */}
        <path className="sip-pen" pathLength="1" d="M30 90l6 7 12-14" />
        <path className="sip-pen" pathLength="1" d="M30 146l6 7 12-14" style={{ animationDelay: '1.05s' }} />
        <path className="sip-pen" pathLength="1" d="M30 230l14 14M44 230l-14 14" style={{ animationDelay: '1.2s' }} />
        {/* the circled line: what you know but did not get onto the paper */}
        <path
          className="sip-pen"
          pathLength="1"
          d="M80 222c40-22 230-26 262-6 22 14-10 30-120 32-80 2-150-6-146-20 3-10 30-14 60-15"
          style={{ animationDelay: '1.35s' }}
        />
        {/* a question mark in the margin */}
        <path className="sip-pen" pathLength="1" d="M352 300c0-12 22-12 22 0 0 9-11 9-11 19" style={{ animationDelay: '1.7s' }} />
        <circle cx="363" cy="330" r="2.6" fill="#c8312b" className="sip-pen-dot" />
        {/* the examiner's score, top right */}
        <path className="sip-pen" pathLength="1" d="M318 22c26-8 52 4 52 22s-24 28-46 24-30-20-20-34" style={{ animationDelay: '0.9s' }} />
        <path d="M332 47h26" stroke="#c8312b" strokeWidth="2" strokeLinecap="round" className="sip-pen-dot" />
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
export function SeasonTrack({ season, calls }) {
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
      {calls ? (
        <div className="sip-slots">
          {Array.from({ length: Math.min(calls, 40) }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
