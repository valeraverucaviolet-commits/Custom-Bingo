import React from 'react';

function YellowTriangle({ children }: { children: React.ReactNode }) {
  return (
    <g>
      <path
        d="M40 12 L69 62 Q70.5 65 67 65 L13 65 Q9.5 65 11 62 Z"
        fill="#FACC15"
        stroke="#0F172A"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {children}
    </g>
  );
}

export function renderYellowAndTrafficGraphic(iconKey: string): React.ReactNode | null {
  switch (iconKey) {
    // YELLOW WARNING SIGNS (46-60)
    case 'wet-floor':
      return (
        <g>
          {/* Yellow A-frame floor stand */}
          <path d="M29 14 L51 14 L57 65 L20 65 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M51 14 L57 65 L62 60 L54 14 Z" fill="#CA8A04" stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="39,20 49,38 29,38" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.8" />
          <circle cx="40" cy="27" r="2" fill="#1E293B" />
          <path d="M36 33 L40 29 L43 34" stroke="#1E293B" strokeWidth="1.8" fill="none" />
          <text x="39" y="50" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#1E293B" fontFamily="sans-serif">
            WET FLOOR
          </text>
        </g>
      );

    case 'high-voltage':
      return (
        <YellowTriangle>
          <polygon points="43,26 32,44 40,44 36,59 49,39 41,39" fill="#0F172A" />
        </YellowTriangle>
      );

    case 'watch-step':
      return (
        <YellowTriangle>
          {/* Tripping person silhouette */}
          <circle cx="44" cy="31" r="3.5" fill="#0F172A" />
          <path d="M32 39 L40 36 L47 41 M40 37 L36 49 L27 54 M38 47 L46 53 L49 58" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22 59 H48 L52 55 H60" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        </YellowTriangle>
      );

    case 'forklift-traffic':
      return (
        <YellowTriangle>
          <rect x="27" y="45" width="14" height="9" rx="1.5" fill="#0F172A" />
          <path d="M30 45 V35 H39 V45" fill="none" stroke="#0F172A" strokeWidth="2.4" />
          <line x1="44" y1="32" x2="44" y2="55" stroke="#0F172A" strokeWidth="2.6" />
          <line x1="44" y1="54" x2="54" y2="54" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="30" cy="56" r="2.8" fill="#0F172A" />
          <circle cx="39" cy="56" r="2.8" fill="#0F172A" />
        </YellowTriangle>
      );

    case 'overhead-hazard':
      return (
        <YellowTriangle>
          <line x1="40" y1="22" x2="40" y2="33" stroke="#0F172A" strokeWidth="2.6" />
          <path d="M40 33 C43 33 43 38 39 38 C36 38 36 35 38 34" fill="none" stroke="#0F172A" strokeWidth="2.3" />
          <line x1="39" y1="38" x2="32" y2="48" stroke="#0F172A" strokeWidth="1.8" />
          <line x1="39" y1="38" x2="48" y2="48" stroke="#0F172A" strokeWidth="1.8" />
          <rect x="30" y="48" width="20" height="8" rx="1" fill="#0F172A" />
        </YellowTriangle>
      );

    case 'slippery-surface':
      return (
        <YellowTriangle>
          <circle cx="37" cy="30" r="3.5" fill="#0F172A" />
          <path d="M29 36 L37 35 L46 39 M37 36 L32 48 L25 53 M37 46 L45 50 L50 56" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="23" y1="59" x2="57" y2="59" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        </YellowTriangle>
      );

    case 'flammable':
      return (
        <YellowTriangle>
          <path
            d="M40 26 C44 33 50 37 49 47 C48 54 44 58 40 58 C35 58 31 54 31 47 C31 40 36 36 37 31 C38 34 40 36 40 26 Z"
            fill="#0F172A"
          />
          <line x1="28" y1="59" x2="52" y2="59" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        </YellowTriangle>
      );

    case 'corrosive':
      return (
        <YellowTriangle>
          {/* Test tube pouring */}
          <path d="M29 28 L38 37 L35 40 L26 31 Z" fill="#0F172A" />
          <path d="M44 28 L53 37 L50 40 L41 31 Z" fill="#0F172A" />
          <circle cx="35" cy="45" r="1.8" fill="#0F172A" />
          <circle cx="45" cy="45" r="1.8" fill="#0F172A" />
          {/* Surface & hand */}
          <rect x="24" y="53" width="13" height="5" fill="#0F172A" />
          <rect x="43" y="53" width="13" height="5" rx="2" fill="#0F172A" />
        </YellowTriangle>
      );

    case 'biohazard':
      return (
        <YellowTriangle>
          <circle cx="40" cy="45" r="3" fill="none" stroke="#0F172A" strokeWidth="2.2" />
          <circle cx="40" cy="39" r="5.5" fill="none" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="34.5" cy="48.5" r="5.5" fill="none" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx="45.5" cy="48.5" r="5.5" fill="none" stroke="#0F172A" strokeWidth="2.5" />
        </YellowTriangle>
      );

    case 'pinch-point':
      return (
        <YellowTriangle>
          {/* Two rollers */}
          <circle cx="33" cy="44" r="6" fill="#0F172A" />
          <circle cx="47" cy="44" r="6" fill="#0F172A" />
          {/* Hand */}
          <path d="M40 27 V43" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" />
          <path d="M35 55 H45" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        </YellowTriangle>
      );

    case 'hot-surface':
      return (
        <YellowTriangle>
          <rect x="26" y="53" width="28" height="4" rx="1" fill="#0F172A" />
          <path d="M32 49 Q29 42 33 36 Q36 31 32 27" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M40 49 Q37 42 41 36 Q44 31 40 27" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M48 49 Q45 42 49 36 Q52 31 48 27" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        </YellowTriangle>
      );

    case 'toxic':
      return (
        <YellowTriangle>
          {/* Skull */}
          <circle cx="40" cy="40" r="8" fill="#0F172A" />
          <rect x="36" y="45" width="8" height="5" fill="#0F172A" />
          <circle cx="37" cy="39" r="2" fill="#FACC15" />
          <circle cx="43" cy="39" r="2" fill="#FACC15" />
          {/* Crossbones */}
          <line x1="29" y1="56" x2="51" y2="48" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="29" y1="48" x2="51" y2="56" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        </YellowTriangle>
      );

    case 'radiation':
      return (
        <YellowTriangle>
          <circle cx="40" cy="46" r="3" fill="#0F172A" />
          <path d="M40 41 L33 32 A11 11 0 0 1 47 32 Z" fill="#0F172A" />
          <path d="M36 48 L26 54 A11 11 0 0 1 28 43 Z" fill="#0F172A" />
          <path d="M44 48 L52 43 A11 11 0 0 1 54 54 Z" fill="#0F172A" />
        </YellowTriangle>
      );

    case 'sharp-objects':
      return (
        <YellowTriangle>
          {/* Blade & cut */}
          <polygon points="40,26 48,47 32,47" fill="#0F172A" />
          <rect x="30" y="51" width="20" height="6" rx="2" fill="#0F172A" />
          <line x1="40" y1="47" x2="40" y2="54" stroke="#FACC15" strokeWidth="2" />
        </YellowTriangle>
      );

    case 'confined-space':
      return (
        <YellowTriangle>
          {/* Tank opening + worker */}
          <circle cx="40" cy="34" r="3.5" fill="#0F172A" />
          <path d="M35 45 L40 39 L45 45" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="40" cy="54" rx="13" ry="5" fill="none" stroke="#0F172A" strokeWidth="2.8" />
        </YellowTriangle>
      );

    // TRAFFIC SIGNS (61-75)
    case 'stop':
      return (
        <g>
          <polygon
            points="28,12 52,12 68,28 68,52 52,68 28,68 12,52 12,28"
            fill="#C62127"
            stroke="#1E293B"
            strokeWidth="2"
          />
          <polygon
            points="30,15 50,15 65,30 65,50 50,65 30,65 15,50 15,30"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
          <text x="40" y="46" textAnchor="middle" fontSize="17" fontWeight="900" fill="#FFFFFF" fontFamily="sans-serif">
            STOP
          </text>
        </g>
      );

    case 'yield':
      return (
        <g>
          <path
            d="M12 16 L68 16 Q71 16 69.5 19 L42 66 Q40 69 38 66 L10.5 19 Q9 16 12 16 Z"
            fill="#FFFFFF"
            stroke="#C62127"
            strokeWidth="7.5"
            strokeLinejoin="round"
          />
          <text x="40" y="31" textAnchor="middle" fontSize="9" fontWeight="900" fill="#C62127" fontFamily="sans-serif">
            YIELD
          </text>
        </g>
      );

    case 'speed-limit-25':
      return (
        <g>
          <rect x="17" y="10" width="46" height="60" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.5" />
          <rect x="20" y="13" width="40" height="54" rx="2.5" fill="none" stroke="#1E293B" strokeWidth="1.4" />
          <text x="40" y="25" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0F172A" fontFamily="sans-serif">
            SPEED
          </text>
          <text x="40" y="34" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0F172A" fontFamily="sans-serif">
            LIMIT
          </text>
          <text x="40" y="60" textAnchor="middle" fontSize="25" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">
            25
          </text>
        </g>
      );

    case 'pedestrian-crossing':
      return (
        <g>
          <rect x="19" y="19" width="42" height="42" rx="4" transform="rotate(45 40 40)" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" />
          {/* Walking person */}
          <circle cx="41" cy="26" r="3.5" fill="#0F172A" />
          <path d="M40 31 L38 42 L32 54 M39 41 L46 54 M33 36 L40 32 L47 38" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="25" y1="56" x2="55" y2="56" stroke="#0F172A" strokeWidth="2" strokeDasharray="4 3" />
        </g>
      );

    case 'construction-ahead':
      return (
        <g>
          <rect x="19" y="19" width="42" height="42" rx="4" transform="rotate(45 40 40)" fill="#F97316" stroke="#0F172A" strokeWidth="3.5" />
          {/* Worker shoveling */}
          <circle cx="38" cy="29" r="3.2" fill="#0F172A" />
          <path d="M36 34 L34 45 L30 53 M35 44 L41 53 M35 37 L44 43 L50 51" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M44 53 Q49 48 55 53 Z" fill="#0F172A" />
        </g>
      );

    case 'one-way':
      return (
        <g>
          <rect x="10" y="25" width="60" height="30" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <path d="M17 33 H48 V28 L63 40 L48 52 V47 H17 Z" fill="#FFFFFF" />
          <text x="35" y="43" textAnchor="middle" fontSize="8" fontWeight="900" fill="#1E293B" fontFamily="sans-serif">
            ONE WAY
          </text>
        </g>
      );

    case 'no-left-turn':
      return (
        <g>
          <rect x="14" y="14" width="52" height="52" rx="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="40" cy="40" r="19" fill="none" stroke="#C62127" strokeWidth="4.5" />
          <path d="M44 50 V37 Q44 33 40 33 H32 M35 29 L30 33 L35 37" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="27" y1="27" x2="53" y2="53" stroke="#C62127" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case 'no-u-turn':
      return (
        <g>
          <rect x="14" y="14" width="52" height="52" rx="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="40" cy="40" r="19" fill="none" stroke="#C62127" strokeWidth="4.5" />
          <path d="M46 50 V35 C46 28 34 28 34 35 V44 M30 41 L34 46 L38 41" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="27" y1="27" x2="53" y2="53" stroke="#C62127" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case 'railroad-crossing':
      return (
        <g>
          <circle cx="40" cy="40" r="28" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" />
          <line x1="21" y1="21" x2="59" y2="59" stroke="#0F172A" strokeWidth="4" />
          <line x1="59" y1="21" x2="21" y2="59" stroke="#0F172A" strokeWidth="4" />
          <text x="24" y="45" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">
            R
          </text>
          <text x="56" y="45" textAnchor="middle" fontSize="14" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">
            R
          </text>
        </g>
      );

    case 'merge-ahead':
      return (
        <g>
          <rect x="19" y="19" width="42" height="42" rx="4" transform="rotate(45 40 40)" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" />
          <path d="M35 55 V29 M31 33 L35 27 L39 33" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M48 53 L36 39" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'flagger-ahead':
      return (
        <g>
          <rect x="19" y="19" width="42" height="42" rx="4" transform="rotate(45 40 40)" fill="#F97316" stroke="#0F172A" strokeWidth="3.5" />
          <circle cx="38" cy="28" r="3.2" fill="#0F172A" />
          <path d="M38 32 V45 L34 55 M38 45 L42 55 M38 35 L49 32" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          <line x1="49" y1="26" x2="49" y2="48" stroke="#0F172A" strokeWidth="2.4" />
          <circle cx="49" cy="25" r="4" fill="#0F172A" />
        </g>
      );

    case 'detour':
      return (
        <g>
          <rect x="10" y="24" width="60" height="32" rx="4" fill="#F97316" stroke="#0F172A" strokeWidth="3" />
          <text x="40" y="38" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">
            DETOUR
          </text>
          <path d="M22 46 H53 M48 42 L55 46 L48 50" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'no-parking':
      return (
        <g>
          <rect x="15" y="12" width="50" height="56" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="40" cy="40" r="18" fill="none" stroke="#C62127" strokeWidth="4.5" />
          <text x="40" y="48" textAnchor="middle" fontSize="24" fontWeight="900" fill="#0F172A" fontFamily="sans-serif">
            P
          </text>
          <line x1="27" y1="27" x2="53" y2="53" stroke="#C62127" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    case 'two-way-traffic':
      return (
        <g>
          <rect x="19" y="19" width="42" height="42" rx="4" transform="rotate(45 40 40)" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" />
          {/* Down arrow left */}
          <path d="M34 28 V52 M30 47 L34 53 L38 47" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Up arrow right */}
          <path d="M46 52 V28 M42 33 L46 27 L50 33" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'speed-bump':
      return (
        <g>
          <rect x="19" y="19" width="42" height="42" rx="4" transform="rotate(45 40 40)" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" />
          <path d="M22 48 H31 Q40 34 49 48 H58" fill="#0F172A" />
        </g>
      );

    case 'laser-hazard':
      return (
        <YellowTriangle>
          <circle cx="35" cy="47" r="4" fill="#0F172A" />
          <line x1="35" y1="47" x2="57" y2="47" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="25" y1="47" x2="45" y2="47" stroke="#0F172A" strokeWidth="2.2" />
          <line x1="35" y1="36" x2="35" y2="57" stroke="#0F172A" strokeWidth="2.2" />
          <line x1="28" y1="40" x2="42" y2="54" stroke="#0F172A" strokeWidth="2.2" />
          <line x1="42" y1="40" x2="28" y2="54" stroke="#0F172A" strokeWidth="2.2" />
        </YellowTriangle>
      );

    case 'explosive-hazard':
      return (
        <YellowTriangle>
          <circle cx="38" cy="48" r="6" fill="#0F172A" />
          <path
            d="M38 39 L36 28 M43 42 L51 34 M45 48 L56 47 M33 42 L26 35 M31 48 L22 49 M42 54 L49 59"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="51" cy="41" r="2" fill="#0F172A" />
          <circle cx="44" cy="32" r="2" fill="#0F172A" />
        </YellowTriangle>
      );

    case 'noise-hazard':
      return (
        <YellowTriangle>
          {/* Ear contour */}
          <path d="M35 36 C30 36 28 42 30 48 C31 52 35 55 37 52 C38 50 37 47 35 46" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" />
          {/* Sound waves */}
          <path d="M43 41 Q47 46 43 51" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M48 37 Q54 46 48 55" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
        </YellowTriangle>
      );

    case 'school-zone':
      return (
        <g>
          {/* Yellow pentagon school sign */}
          <polygon
            points="40,10 66,30 60,66 20,66 14,30"
            fill="#FACC15"
            stroke="#0F172A"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="33" cy="31" r="3.5" fill="#0F172A" />
          <path d="M33 36 L31 47 L27 58 M33 46 L37 58 M27 41 L33 38 L39 42" fill="none" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="48" cy="34" r="3" fill="#0F172A" />
          <path d="M48 38 L47 48 L43 58 M48 48 L52 58 M43 43 L48 40 L53 44" fill="none" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
        </g>
      );

    case 'slippery-road':
      return (
        <g>
          <rect x="19" y="19" width="42" height="42" rx="4" transform="rotate(45 40 40)" fill="#FACC15" stroke="#0F172A" strokeWidth="3.5" />
          {/* Car silhouette */}
          <path d="M31 35 L34 28 H46 L49 35 H52 V42 H28 V35 Z" fill="#0F172A" />
          {/* Swerving skid tracks */}
          <path d="M33 44 Q28 49 35 54 Q40 57 35 61" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M47 44 Q42 49 49 54 Q54 57 49 61" fill="none" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      );

    case 'no-right-turn':
      return (
        <g>
          <rect x="14" y="14" width="52" height="52" rx="5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="40" cy="40" r="19" fill="none" stroke="#C62127" strokeWidth="4.5" />
          <path d="M36 50 V37 Q36 33 40 33 H48 M45 29 L50 33 L45 37" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="27" y1="27" x2="53" y2="53" stroke="#C62127" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      );

    default:
      return null;
  }
}
