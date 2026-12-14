import { GRAPHICS, LAYOUT } from '@/lib/book/script';

/**
 * EMT method as a road with four stops: mistake, why it happened, whether it
 * came back, and the end of the road, "We stop when it stops." Wide screens
 * get a winding road (SVG) with the stops placed on it; phones get the same
 * stops down a straight vertical road. The road draws itself on scroll
 * (Motion.js, data-anim="draw").
 */
const STOPS = [
  { x: 9, y: 74 },
  { x: 36, y: 30 },
  { x: 64, y: 68 },
  { x: 90, y: 26 },
];

const ROAD = 'M0 200 C 70 200 60 82 360 80 S 560 190 640 176 S 840 70 1000 66';

export default function EmtRoad() {
  const labels = [...GRAPHICS.logCols, GRAPHICS.logEnd];
  return (
    <div className="v3-road" data-anim="draw stagger">
      <p className="v3-road-title">{LAYOUT.emtLabel}</p>
      <svg className="v3-road-svg" viewBox="0 0 1000 260" preserveAspectRatio="none" aria-hidden="true">
        <path d={ROAD} fill="none" stroke="#1d2b3a" strokeWidth="44" strokeLinecap="round" data-draw />
        <path d={ROAD} fill="none" stroke="#ffffff" strokeWidth="3" strokeDasharray="18 16" opacity=".8" />
      </svg>
      <ol className="v3-road-stops">
        {labels.map((t, i) => (
          <li
            key={t}
            data-item
            className={i === labels.length - 1 ? 'v3-stop v3-stop-end' : 'v3-stop'}
            style={{ '--x': `${STOPS[i].x}%`, '--y': `${STOPS[i].y}%` }}
          >
            <span className="v3-stop-pin" aria-hidden="true">
              {i + 1}
            </span>
            <span className="v3-stop-label">{t}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
