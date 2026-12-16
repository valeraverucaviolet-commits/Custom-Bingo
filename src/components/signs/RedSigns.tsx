import React from 'react';

function ProhibitionRing({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <circle cx="40" cy="40" r="28" fill="#FFFFFF" stroke="#C62127" strokeWidth="6.5" />
      {children}
      <line x1="20" y1="20" x2="60" y2="60" stroke="#C62127" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function FireSquare({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <rect x="12" y="12" width="56" height="56" rx="7" fill="#C62127" stroke="#991B1B" strokeWidth="2" />
      <rect x="16" y="16" width="48" height="48" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
      {children}
    </g>
  );
}

export function renderRedSignGraphic(iconKey: string): React.ReactNode | null {
  switch (iconKey) {
    case 'no-smoking':
      return (
        <ProhibitionRing>
          {/* Cigarette */}
          <rect x="21" y="38" width="32" height="7" fill="#1E293B" rx="1" />
          <rect x="46" y="38" width="7" height="7" fill="#94A3B8" />
          <rect x="54" y="38" width="3" height="7" fill="#EF4444" />
          {/* Smoke curls */}
          <path d="M55 34 Q58 29 53 26 Q50 23 54 19" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
        </ProhibitionRing>
      );

    case 'fire-extinguisher':
      return (
        <FireSquare>
          {/* Extinguisher cylinder */}
          <rect x="27" y="32" width="13" height="27" rx="4" fill="#FFFFFF" />
          <path d="M30 32 V27 H37 V32" fill="#FFFFFF" />
          <path d="M27 25 H41 M33 25 L43 22" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M27 29 Q21 31 22 41 L20 46" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          {/* Flames */}
          <path d="M46 58 Q43 49 48 42 Q47 36 53 31 Q54 41 59 45 Q61 52 55 58 Z" fill="#FFFFFF" />
        </FireSquare>
      );

    case 'do-not-enter':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#C62127" stroke="#991B1B" strokeWidth="2" />
          <circle cx="40" cy="40" r="26" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
          <rect x="19" y="34" width="42" height="12" rx="2" fill="#FFFFFF" />
        </g>
      );

    case 'fire-alarm':
      return (
        <FireSquare>
          {/* Button box */}
          <rect x="22" y="21" width="16" height="16" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <circle cx="30" cy="29" r="3.5" fill="#FFFFFF" />
          {/* Pressing hand */}
          <path
            d="M30 33 V46 M26 42 V52 Q26 57 32 57 H37 Q42 57 42 51 V44 Q42 41 38 41 H34"
            fill="#FFFFFF"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Flame */}
          <path d="M47 56 Q44 46 50 38 Q49 30 55 25 Q56 36 60 41 Q62 49 56 56 Z" fill="#FFFFFF" />
        </FireSquare>
      );

    case 'no-open-flame':
      return (
        <ProhibitionRing>
          {/* Matchstick & flame */}
          <path d="M40 21 Q48 30 46 39 Q43 44 40 44 Q37 44 34 39 Q32 30 40 21 Z" fill="#1E293B" />
          <rect x="38" y="44" width="4" height="16" rx="1" fill="#1E293B" />
        </ProhibitionRing>
      );

    case 'fire-hose':
      return (
        <FireSquare>
          {/* Hose reel circle */}
          <circle cx="36" cy="40" r="15" fill="none" stroke="#FFFFFF" strokeWidth="5" />
          <circle cx="36" cy="40" r="6" fill="#FFFFFF" />
          {/* Nozzle */}
          <path d="M51 40 H58 L61 36 V44 L58 40" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2" strokeLinejoin="round" />
        </FireSquare>
      );

    case 'no-phones':
      return (
        <ProhibitionRing>
          <rect x="31" y="22" width="18" height="36" rx="3" fill="#1E293B" />
          <rect x="33.5" y="26" width="13" height="25" fill="#E2E8F0" />
          <circle cx="40" cy="54.5" r="1.5" fill="#FFFFFF" />
        </ProhibitionRing>
      );

    case 'emergency-stop':
      return (
        <g>
          {/* Yellow octagonal collar + Red mushroom E-Stop button */}
          <circle cx="40" cy="40" r="29" fill="#FACC15" stroke="#1E293B" strokeWidth="2.4" />
          <circle cx="40" cy="40" r="19" fill="#C62127" stroke="#7F1D1D" strokeWidth="2.5" />
          <circle cx="40" cy="40" r="14" fill="#EF4444" />
          <text
            x="40"
            y="43.5"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="800"
            fill="#FFFFFF"
            fontFamily="sans-serif"
          >
            STOP
          </text>
        </g>
      );

    case 'do-not-touch':
      return (
        <ProhibitionRing>
          {/* Open hand palm */}
          <path
            d="M31 55 V37 C31 35 34 35 34 37 V43 L35 25 C35 23 38 23 38 25 V40 L40 22 C40 20 43 20 43 22 V40 L45 25 C45 23 48 23 48 25 V42 L51 33 C52 31 54 32 54 34 L50 51 L48 55 Z"
            fill="#1E293B"
          />
        </ProhibitionRing>
      );

    case 'no-pedestrians':
      return (
        <ProhibitionRing>
          <circle cx="41" cy="24" r="4" fill="#1E293B" />
          <path d="M40 29 L38 43 L31 56 M39 43 L47 56 M33 35 L40 31 L48 37" fill="none" stroke="#1E293B" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        </ProhibitionRing>
      );

    case 'no-camera':
      return (
        <ProhibitionRing>
          <rect x="23" y="31" width="34" height="22" rx="3" fill="#1E293B" />
          <path d="M33 31 L36 25 H44 L47 31 Z" fill="#1E293B" />
          <circle cx="40" cy="42" r="6.5" fill="#FFFFFF" />
          <circle cx="40" cy="42" r="3.5" fill="#1E293B" />
        </ProhibitionRing>
      );

    case 'no-forklifts':
      return (
        <ProhibitionRing>
          {/* Forklift silhouette */}
          <rect x="25" y="41" width="17" height="11" rx="2" fill="#1E293B" />
          <path d="M29 41 V30 H40 V41" fill="none" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="45" y1="26" x2="45" y2="52" stroke="#1E293B" strokeWidth="3" />
          <line x1="45" y1="51" x2="57" y2="51" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="29" cy="54" r="3.5" fill="#1E293B" />
          <circle cx="40" cy="54" r="3.5" fill="#1E293B" />
        </ProhibitionRing>
      );

    case 'fire-blanket':
      return (
        <FireSquare>
          <rect x="23" y="23" width="34" height="34" rx="2" fill="#FFFFFF" />
          <path d="M29 49 Q31 35 40 29 Q47 36 49 49 Z" fill="#C62127" />
          <path d="M25 32 H55" stroke="#C62127" strokeWidth="3" strokeDasharray="4 3" />
        </FireSquare>
      );

    case 'fire-call-point':
      return (
        <FireSquare>
          <rect x="23" y="23" width="34" height="34" rx="3" fill="#FFFFFF" />
          <circle cx="40" cy="40" r="7" fill="#C62127" />
          <path d="M26 40 H31 M49 40 H54 M40 26 V31 M40 49 V54" stroke="#C62127" strokeWidth="2.5" strokeLinecap="round" />
        </FireSquare>
      );

    case 'keep-clear':
      return (
        <g>
          <rect x="12" y="16" width="56" height="48" rx="5" fill="#FFFFFF" stroke="#C62127" strokeWidth="4" />
          <rect x="14" y="18" width="52" height="16" fill="#C62127" />
          <text x="40" y="29.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">
            KEEP
          </text>
          <text x="40" y="51" textAnchor="middle" fontSize="12" fontWeight="900" fill="#C62127" fontFamily="sans-serif">
            CLEAR
          </text>
        </g>
      );

    case 'no-food-drink':
      return (
        <ProhibitionRing>
          {/* Cup with straw */}
          <path d="M24 34 H37 L35 53 H26 Z" fill="#1E293B" />
          <path d="M31 34 L34 25 L39 24" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          {/* Burger */}
          <path d="M41 42 C41 36 56 36 56 42 Z" fill="#1E293B" />
          <rect x="41" y="44" width="15" height="3.5" rx="1" fill="#1E293B" />
          <path d="M41 49 H56 C56 53 41 53 41 49 Z" fill="#1E293B" />
        </ProhibitionRing>
      );

    case 'no-running':
      return (
        <ProhibitionRing>
          <circle cx="44" cy="24" r="4" fill="#1E293B" />
          <path
            d="M31 34 L41 30 L50 35 M41 31 L36 42 L26 49 M38 41 L48 46 L52 56"
            fill="none"
            stroke="#1E293B"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </ProhibitionRing>
      );

    case 'fire-ladder':
      return (
        <FireSquare>
          <line x1="25" y1="21" x2="25" y2="59" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="41" y1="21" x2="41" y2="59" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="25" y1="28" x2="41" y2="28" stroke="#FFFFFF" strokeWidth="2.8" />
          <line x1="25" y1="36" x2="41" y2="36" stroke="#FFFFFF" strokeWidth="2.8" />
          <line x1="25" y1="44" x2="41" y2="44" stroke="#FFFFFF" strokeWidth="2.8" />
          <line x1="25" y1="52" x2="41" y2="52" stroke="#FFFFFF" strokeWidth="2.8" />
          {/* Flame icon */}
          <path d="M48 56 Q45 47 51 40 Q50 33 56 28 Q57 38 61 42 Q63 50 57 56 Z" fill="#FFFFFF" />
        </FireSquare>
      );

    default:
      return null;
  }
}
