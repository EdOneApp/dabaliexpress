import { useId } from "react";

/** Cuillère + fourchette croisées : le « X » de Dabali Xpress (redessiné d'après l'enseigne). */
export function Cutlery({ handle = "#FFD800", tool = "#FFFFFF" }: { handle?: string; tool?: string }) {
  return (
    <g>
      {/* Fourchette : dents en haut à droite, manche en bas à gauche */}
      <g transform="translate(128 120) rotate(36)">
        <path d="M-17 -98 h6 v34 h4 v-34 h6 v34 h4 v-34 h6 v34 h4 v-34 h6 v40 c0 14 -8 20 -16 22 v12 h-9 v-12 c-8 -2 -17 -8 -17 -22 z" fill={tool} />
        <rect x="-5.5" y="-28" width="11" height="104" rx="5.5" fill={tool} />
      </g>
      {/* Cuillère : cuilleron en haut à gauche, manche jaune en bas à droite */}
      <g transform="translate(126 120) rotate(-38)">
        <ellipse cx="0" cy="-62" rx="23" ry="33" fill={tool} />
        <path d="M-6 -32 C-6 -20 -7 -6 -7 6 L7 6 C7 -6 6 -20 6 -32 Z" fill={tool} />
        <path d="M-7 4 L7 4 L8 72 C8 78 -8 78 -8 72 Z" fill={handle} />
      </g>
    </g>
  );
}

export default function Logo({ className, title = "Dabali Xpress" }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 400 230" className={className} role="img" aria-label={title}>
      <defs>
        <radialGradient id={`g${id}`} cx="40%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ff2a2a" />
          <stop offset=".6" stopColor="#e30a13" />
          <stop offset="1" stopColor="#b5000d" />
        </radialGradient>
        <filter id={`s${id}`} x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="2.5" dy="3" stdDeviation="0" floodColor="#8a0008" floodOpacity="1" />
        </filter>
      </defs>
      <ellipse cx="200" cy="115" rx="192" ry="104" fill="#e30a13" />
      <ellipse cx="200" cy="115" rx="184" ry="96" fill={`url(#g${id})`} stroke="#fff" strokeWidth="9" />
      <path d="M46 70 C110 20 300 18 352 64" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="14" strokeLinecap="round" />
      <Cutlery />
      <g filter={`url(#s${id})`} fill="#FFD800" fontFamily="var(--font-barlow), 'Barlow Condensed', 'Arial Narrow', sans-serif" fontStyle="italic" fontWeight="900">
        <text x="168" y="112" fontSize="86" letterSpacing="-1">dabali</text>
        <text x="176" y="186" fontSize="86" letterSpacing="-1">press</text>
      </g>
    </svg>
  );
}

/** Pastille compacte : X sur fond rouge (favicon, avatar). */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" className={className} role="img" aria-label="Dabali Xpress">
      <circle cx="128" cy="128" r="124" fill="#e30a13" />
      <circle cx="128" cy="128" r="112" fill="none" stroke="#fff" strokeWidth="8" />
      <g transform="translate(4 8)">
        <Cutlery />
      </g>
    </svg>
  );
}
