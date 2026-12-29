import { useId } from "react";

// All four drawings share a 280 x 148 canvas, with the origin at the centre.
function BrowserWindows({ face, edge }) {
  return (
    <g>
      {[2, 1, 0].map(layer => (
        <g
          key={layer}
          transform={`translate(${-72 + layer * 17} ${-34 - layer * 10}) skewY(9)`}
        >
          <rect width="110" height="72" rx="7" fill={face} stroke={edge} strokeWidth="1.7" />
          <path d="M0 16H110" opacity=".7" />
          {[9, 16, 23].map(x => <circle key={x} cx={x} cy="8" r="1.8" fill="currentColor" stroke="none" />)}
          <path d="M86 8h15" opacity=".55" strokeWidth="2" />
          {layer === 0 && (
            <path className="signal" d="M42 35 31 44l11 9m17-23-9 28m18-23 11 9-11 9" strokeWidth="3.6" />
          
          )}
        </g>
      ))}
    </g>
  );
}

function Database({ face, edge }) {
  return (
    <g>
      <path d="m-80 20 80 36 80-36M-80 27l80 36 80-36" opacity=".32" />
      {[21, -4, -29].map(y => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M-48 0v18a48 15 0 0 0 96 0V0Z" fill={face} stroke={edge} strokeWidth="1.6" />
          <ellipse rx="48" ry="15" fill={face} stroke={edge} strokeWidth="1.6" />
          <path d="M-39 17q10 6 27 7" opacity=".65" />
          <g className="signal" fill="currentColor" stroke="none">
            <circle cx="31" cy="20" r="2" />
            <circle cx="38" cy="17.5" r="2" />
          </g>
        </g>
      ))}
      <ellipse cy="-29" rx="36" ry="10" opacity=".55" />
      <ellipse cy="-29" rx="13" ry="4" fill="currentColor" stroke="none" />
      <path d="M-67 8v-48m134 48v-48" strokeDasharray="2 5" opacity=".55" />
    </g>
    
  );
}

const layers = [
  [[-72, -28], [-72, 0], [-72, 28]],
  [[-25, -46], [-25, -15], [-25, 15], [-25, 46]],
  [[25, -46], [25, -15], [25, 15], [25, 46]],
  [[72, -28], [72, 0], [72, 28]],
];

function Network({ face }) {
  return (
    <g>
      {layers.slice(1).map((layer, index) => (
        <path
          key={index}
          strokeWidth="1.1"
          opacity=".36"
          d={layers[index].flatMap(from => layer.map(to => `M${from}L${to}`)).join(" ")}
        />
      ))}
      <path className="signal" d="M-72 0 -25 -46 25 15 72 -28M-72 28 -25 -15 25 46 72 0" strokeWidth="1.8" />
      {layers.flat().map(([x, y]) => (
        <g key={x + "," + y} transform={`translate(${x} ${y})`}>
          <circle r="6.5" fill={face} strokeWidth="1.6" />
          <circle r="2.5" fill="currentColor" stroke="none" />
        </g>
      ))}
    </g>
  );
}


function Chip({ face, edge }) {
  return (
    <g>
      <g transform="scale(1 .68) rotate(45)">
        {[0, 90, 180, 270].map(angle => (
          <g key={angle} transform={`rotate(${angle})`}>
            {[-30, -20, -10, 0, 10, 20, 30].map(x => (
              <path key={x} d={`M${x} -43v-11`} stroke="#e8b956" strokeWidth="4" />
            ))}
            <path d="M-30 -55v-21h-25m45 21v-14l-17-17v-22M10 -55v-33m20 33v-11l16-16" opacity=".6" />
            <circle cx="-55" cy="-76" r="2.4" fill="currentColor" />
            <circle cx="10" cy="-88" r="2.6" fill="currentColor" />
            <circle cx="46" cy="-82" r="2.2" fill="currentColor" />
          </g>
        ))}
        <rect x="-44" y="-44" width="88" height="88" rx="6" fill={face} stroke={edge} strokeWidth="2.8" />
        <rect x="-35" y="-35" width="70" height="70" rx="3" opacity=".65" />
      </g>
      <g className="signal" strokeWidth="3">
        <path d="M-17 -5Q0 -20 17 -5M-11 1Q0 -9 11 1M-5 7Q0 2 5 7" />
        <circle cy="12" r="1" fill="currentColor" />
      </g>
    </g>
  );
}

const illustrations = { web: BrowserWindows, database: Database, learning: Network, hardware: Chip };

export default function TechArtwork({ type }) {
  const id = useId();
  const Drawing = illustrations[type];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="-140 -74 280 148"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <linearGradient id={id + "-face"} x1="0" y1="0" x2="1" y2=".55">
          <stop stopColor="#66502b" />
          <stop offset=".3" stopColor="#372e20" />
          <stop offset=".72" stopColor="#211f1a" />
          <stop offset="1" stopColor="#463923" />
        </linearGradient>
        <linearGradient id={id + "-edge"} x1="0" y1="0" x2="1" y2=".8">
          <stop stopColor="#ffedb5" />
          <stop offset=".6" stopColor="#f4ba3b" />
          <stop offset="1" stopColor="#ad772b" />
        </linearGradient>
      </defs>
      <g opacity=".3">
        <path d="M-146 -30h40l20 20h19M-146 33h50l17 -17h31M146 30h-40l-20 -20h-19M146 -33h-50l-17 17h-31" />
        <path d="M-146 -18h34l20 20h13M146 18h-34l-20 -20h-13" />
      </g>
      <g fill="currentColor" stroke="none">
        <circle r="2.3" cx="-106" cy="-30" />
        <circle r="2.3" cx="106" cy="30" />
        <circle r="1.8" cx="-96" cy="33" />
        <circle r="1.8" cx="96" cy="-33" />
      </g>
      <Drawing face={`url(#${id}-face)`} edge={`url(#${id}-edge)`} />
    </svg>
  );
}
