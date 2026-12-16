import React from 'react';

export function renderPpeGraphic(iconKey: string): React.ReactNode | null {
  switch (iconKey) {
    case 'hard-hat':
      return (
        <g>
          {/* Yellow safety hard hat with brim and chin strap */}
          <path
            d="M16 46 C16 26, 25 16, 40 16 C55 16, 64 26, 64 46 Z"
            fill="#FACC15"
            stroke="#1E293B"
            strokeWidth="2.5"
          />
          <path d="M35 16 L37 42 M45 16 L43 42" stroke="#CA8A04" strokeWidth="2.2" />
          <path
            d="M35 15 C35 13, 45 13, 45 15 L44 35 L36 35 Z"
            fill="#FDE047"
            stroke="#1E293B"
            strokeWidth="2"
          />
          <path
            d="M12 46 Q40 53 68 46 L66 51 Q40 57 14 51 Z"
            fill="#EAB308"
            stroke="#1E293B"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M23 52 L28 65 Q40 70 52 65 L57 52"
            fill="none"
            stroke="#334155"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <rect x="35" y="64" width="10" height="5" rx="2" fill="#475569" stroke="#1E293B" strokeWidth="1.5" />
        </g>
      );

    case 'safety-glasses':
      return (
        <g>
          {/* Side arms */}
          <path d="M10 35 L18 24 L27 24" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M70 35 L62 24 L53 24" fill="none" stroke="#334155" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Frame & lenses */}
          <path
            d="M10 34 Q40 30 70 34 L68 49 Q65 56 54 56 Q44 56 42 46 Q40 43 38 46 Q36 56 26 56 Q15 56 12 49 Z"
            fill="#BAE6FD"
            fillOpacity="0.85"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Top brow bar */}
          <path d="M10 34 Q40 29 70 34" fill="none" stroke="#1E3A8A" strokeWidth="3.5" strokeLinecap="round" />
          {/* Lens reflections */}
          <path d="M18 39 L24 51 M23 39 L27 47" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
          <path d="M51 39 L57 51 M56 39 L60 47" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
        </g>
      );

    case 'work-gloves':
      return (
        <g>
          {/* Left back glove */}
          <path
            d="M14 58 L14 40 L10 32 C9 29 12 27 14 30 L18 37 L18 20 C18 17 22 17 22 20 L23 35 L25 16 C25 13 29 13 29 16 L30 35 L33 19 C33 16 37 16 37 19 L37 38 L40 31 C42 29 45 31 43 35 L39 50 L38 58 Z"
            fill="#3B82F6"
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="13" y="56" width="26" height="9" rx="2" fill="#1E3A8A" stroke="#1E293B" strokeWidth="2" />
          {/* Right front leather glove */}
          <path
            d="M36 59 L35 42 L31 35 C29 32 32 29 35 32 L40 38 L40 21 C40 18 44 18 44 21 L45 36 L47 17 C47 14 51 14 51 17 L52 36 L55 20 C55 17 59 17 59 20 L59 38 L64 31 C66 29 69 31 67 35 L62 50 L61 59 Z"
            fill="#F59E0B"
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M40 42 Q50 45 58 42" fill="none" stroke="#92400E" strokeWidth="2" />
          <rect x="35" y="57" width="27" height="10" rx="2" fill="#475569" stroke="#1E293B" strokeWidth="2" />
        </g>
      );

    case 'hivis-vest':
      return (
        <g>
          {/* Neon yellow vest body */}
          <path
            d="M23 14 L32 14 L35 28 L45 28 L48 14 L57 14 L63 29 L59 34 L59 66 L21 66 L21 34 L17 29 Z"
            fill="#D9F99D"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Center zipper */}
          <line x1="40" y1="28" x2="40" y2="66" stroke="#1E293B" strokeWidth="2.2" />
          {/* Reflective silver bands */}
          <rect x="21" y="42" width="38" height="6" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
          <rect x="21" y="54" width="38" height="6" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />
          <rect x="25" y="15" width="5" height="27" fill="#E2E8F0" stroke="#475569" strokeWidth="1.4" />
          <rect x="50" y="15" width="5" height="27" fill="#E2E8F0" stroke="#475569" strokeWidth="1.4" />
        </g>
      );

    case 'steel-toe-boots':
      return (
        <g>
          {/* Back boot */}
          <path
            d="M36 18 L52 18 L54 44 L67 49 C70 50 70 57 66 57 L36 57 Z"
            fill="#92400E"
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="35" y="55" width="34" height="5" rx="1.5" fill="#1E293B" />
          {/* Front boot */}
          <path
            d="M14 23 L32 23 L35 49 L49 54 C53 55 53 62 49 62 L14 62 Z"
            fill="#D97706"
            stroke="#1E293B"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Steel toe cap accent */}
          <path d="M40 53 L49 54 C52 55 52 62 49 62 L40 62 Z" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.8" />
          {/* Sole */}
          <path d="M13 62 L52 62 L52 67 L40 67 L38 65 L28 65 L26 67 L13 67 Z" fill="#1E293B" />
          {/* Laces */}
          <line x1="30" y1="30" x2="36" y2="30" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="31" y1="36" x2="37" y2="36" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="32" y1="42" x2="38" y2="42" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'face-shield':
      return (
        <g>
          {/* Headgear crown */}
          <path d="M18 22 C18 14, 62 14, 62 22 L62 28 L18 28 Z" fill="#1D4ED8" stroke="#1E293B" strokeWidth="2.3" />
          <rect x="16" y="25" width="48" height="6" rx="2" fill="#0F172A" />
          {/* Clear polycarbonate visor */}
          <path
            d="M19 31 L61 31 L58 62 Q40 70 22 62 Z"
            fill="#E0F2FE"
            fillOpacity="0.85"
            stroke="#1E293B"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M26 37 L34 57 M31 37 L37 52" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'dust-mask':
      return (
        <g>
          {/* Elastic straps */}
          <path d="M18 32 Q10 38 18 47" fill="none" stroke="#475569" strokeWidth="2.5" />
          <path d="M62 32 Q70 38 62 47" fill="none" stroke="#475569" strokeWidth="2.5" />
          {/* Cupped N95 mask */}
          <path
            d="M18 36 Q40 16 62 36 Q62 60 40 64 Q18 60 18 36 Z"
            fill="#F8FAFC"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Nose clip */}
          <path d="M32 23 Q40 20 48 23" fill="none" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          {/* Valve */}
          <circle cx="40" cy="44" r="7" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
          <line x1="35" y1="44" x2="45" y2="44" stroke="#334155" strokeWidth="1.5" />
          <line x1="40" y1="39" x2="40" y2="49" stroke="#334155" strokeWidth="1.5" />
        </g>
      );

    case 'respirator':
      return (
        <g>
          {/* Straps */}
          <path d="M22 28 L12 20 M58 28 L68 20 M24 52 L14 58 M56 52 L66 58" stroke="#334155" strokeWidth="2.6" strokeLinecap="round" />
          {/* Silicone mask body */}
          <path
            d="M24 28 Q40 16 56 28 L58 52 Q40 66 22 52 Z"
            fill="#334155"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Left & right filter cartridges */}
          <circle cx="22" cy="47" r="10" fill="#EC4899" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="22" cy="47" r="5" fill="#9D174D" />
          <circle cx="58" cy="47" r="10" fill="#EC4899" stroke="#1E293B" strokeWidth="2.2" />
          <circle cx="58" cy="47" r="5" fill="#9D174D" />
          {/* Center valve */}
          <circle cx="40" cy="49" r="6" fill="#94A3B8" stroke="#0F172A" strokeWidth="2" />
        </g>
      );

    case 'safety-harness':
      return (
        <g>
          {/* D-ring top */}
          <circle cx="40" cy="14" r="5" fill="none" stroke="#64748B" strokeWidth="3" />
          {/* Shoulder straps */}
          <path d="M25 18 L34 44 L22 65" fill="none" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M55 18 L46 44 L58 65" fill="none" stroke="#2563EB" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          {/* Chest & waist straps */}
          <rect x="24" y="30" width="32" height="6" rx="2" fill="#FACC15" stroke="#1E293B" strokeWidth="1.8" />
          <rect x="22" y="45" width="36" height="7" rx="2" fill="#FACC15" stroke="#1E293B" strokeWidth="1.8" />
          {/* Buckle */}
          <rect x="36" y="44" width="8" height="9" rx="1" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.8" />
          {/* Leg loops */}
          <path d="M20 58 L35 58 M45 58 L60 58" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </g>
      );

    case 'ear-muffs':
      return (
        <g>
          {/* Headband */}
          <path d="M18 44 C18 14, 62 14, 62 44" fill="none" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <path d="M26 19 Q40 12 54 19" fill="none" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
          {/* Left & Right Ear Cups */}
          <rect x="11" y="36" width="14" height="24" rx="6" fill="#EF4444" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="22" y="39" width="4" height="18" rx="2" fill="#334155" />
          <rect x="55" y="36" width="14" height="24" rx="6" fill="#EF4444" stroke="#1E293B" strokeWidth="2.4" />
          <rect x="54" y="39" width="4" height="18" rx="2" fill="#334155" />
        </g>
      );

    case 'ear-plugs':
      return (
        <g>
          {/* Connecting cord */}
          <path d="M25 50 C25 68, 55 68, 55 50" fill="none" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
          {/* Left conical ear plug */}
          <path d="M21 50 L19 25 Q25 18 31 25 L29 50 Z" fill="#F97316" stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="20" y1="33" x2="30" y2="33" stroke="#C2410C" strokeWidth="2" />
          <line x1="20" y1="40" x2="30" y2="40" stroke="#C2410C" strokeWidth="2" />
          {/* Right conical ear plug */}
          <path d="M51 50 L49 25 Q55 18 61 25 L59 50 Z" fill="#F97316" stroke="#1E293B" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="50" y1="33" x2="60" y2="33" stroke="#C2410C" strokeWidth="2" />
          <line x1="50" y1="40" x2="60" y2="40" stroke="#C2410C" strokeWidth="2" />
        </g>
      );

    case 'welding-helmet':
      return (
        <g>
          {/* Helmet shell */}
          <path
            d="M20 24 C20 12, 60 12, 60 24 L62 56 Q40 68 18 56 Z"
            fill="#1E293B"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Red/orange flame stripe accent */}
          <path d="M24 22 Q40 16 56 22" fill="none" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
          {/* Auto-darkening viewing window */}
          <rect x="25" y="29" width="30" height="16" rx="2.5" fill="#10B981" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="28" y1="33" x2="38" y2="33" stroke="#A7F3D0" strokeWidth="2" strokeLinecap="round" />
          {/* Breathing vents */}
          <line x1="30" y1="53" x2="50" y2="53" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="33" y1="58" x2="47" y2="58" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'chemical-apron':
      return (
        <g>
          {/* Neck loop */}
          <path d="M32 18 C32 10, 48 10, 48 18" fill="none" stroke="#1E293B" strokeWidth="3" />
          {/* Waist ties */}
          <path d="M22 38 L12 40 M58 38 L68 40" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
          {/* Apron body */}
          <path
            d="M30 18 L50 18 L52 34 L60 38 L60 66 L20 66 L20 38 L28 34 Z"
            fill="#FACC15"
            stroke="#1E293B"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Front pocket & droplet symbol */}
          <rect x="30" y="45" width="20" height="13" rx="2" fill="#FEF08A" stroke="#1E293B" strokeWidth="1.8" />
          <path d="M40 24 C40 24, 35 31, 35 34 A5 5 0 0 0 45 34 C45 31, 40 24, 40 24 Z" fill="#0EA5E9" stroke="#1E293B" strokeWidth="1.5" />
        </g>
      );

    case 'knee-pads':
      return (
        <g>
          {/* Left knee pad */}
          <path d="M13 24 L35 24 L34 55 Q24 61 14 55 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="17" y="29" width="14" height="19" rx="5" fill="#F97316" stroke="#0F172A" strokeWidth="1.8" />
          {/* Right knee pad */}
          <path d="M45 24 L67 24 L66 55 Q56 61 46 55 Z" fill="#334155" stroke="#0F172A" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="49" y="29" width="14" height="19" rx="5" fill="#F97316" stroke="#0F172A" strokeWidth="1.8" />
        </g>
      );

    case 'coveralls':
      return (
        <g>
          {/* Full protective suit */}
          <path
            d="M31 12 L49 12 L64 22 L60 34 L52 30 L52 67 L42 67 L40 46 L38 67 L28 67 L28 30 L20 34 L16 22 Z"
            fill="#3B82F6"
            stroke="#1E293B"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Collar & Zipper */}
          <path d="M33 12 L40 20 L47 12" fill="none" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="40" y1="20" x2="40" y2="46" stroke="#E2E8F0" strokeWidth="2" />
          {/* Reflective stripes */}
          <rect x="28" y="34" width="24" height="4" fill="#FDE047" />
          <rect x="28" y="55" width="10" height="4" fill="#FDE047" />
          <rect x="42" y="55" width="10" height="4" fill="#FDE047" />
        </g>
      );

    case 'safety-goggles':
      return (
        <g>
          {/* Elastic wrap strap */}
          <path d="M12 40 C8 40 8 27 16 27 M68 40 C72 40 72 27 64 27" fill="none" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
          {/* Sealed rubber housing */}
          <path
            d="M12 31 Q40 24 68 31 L66 51 Q56 58 45 54 L40 48 L35 54 Q24 58 14 51 Z"
            fill="#1D4ED8"
            stroke="#0F172A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Clear panoramic lens */}
          <path
            d="M17 35 Q40 30 63 35 L61 48 Q54 53 45 50 L40 44 L35 50 Q26 53 19 48 Z"
            fill="#E0F2FE"
            stroke="#0F172A"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M23 38 L28 47 M28 37 L31 43" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M49 38 L54 47 M54 37 L57 43" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'cut-gloves':
      return (
        <g>
          {/* Kevlar cut-resistant glove */}
          <path
            d="M25 60 L24 42 L18 35 C16 32 19 29 22 31 L27 37 L27 20 C27 17 31 17 31 20 L32 34 L35 16 C35 13 39 13 39 16 L40 34 L43 18 C43 15 47 15 47 18 L48 35 L51 22 C51 19 55 19 55 22 L54 44 L51 60 Z"
            fill="#CBD5E1"
            stroke="#1E293B"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Coated palm grip */}
          <path d="M26 42 Q39 39 52 42 L51 56 H26 Z" fill="#0F766E" stroke="#1E293B" strokeWidth="2" />
          {/* Elastic cuff */}
          <rect x="24" y="57" width="28" height="9" rx="2" fill="#0EA5E9" stroke="#1E293B" strokeWidth="2" />
          {/* Cut-shield emblem */}
          <path d="M39 43 L45 45.5 V50 C45 53 39 55 39 55 C39 55 33 53 33 50 V45.5 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="1.6" />
        </g>
      );

    case 'bump-cap':
      return (
        <g>
          {/* Baseball-style protective bump cap dome */}
          <path
            d="M15 46 C15 26, 26 17, 42 17 C55 17, 63 26, 63 44 L15 46 Z"
            fill="#1D4ED8"
            stroke="#0F172A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Top button */}
          <circle cx="41" cy="16" r="3" fill="#0F172A" />
          {/* Seam & side vent */}
          <path d="M41 17 C36 28 35 37 36 45" fill="none" stroke="#93C5FD" strokeWidth="2" />
          <circle cx="28" cy="34" r="2.2" fill="#E0F2FE" />
          <circle cx="34" cy="30" r="2.2" fill="#E0F2FE" />
          {/* Curved front visor */}
          <path
            d="M42 44 L69 47 C71 48 70 53 65 53 L35 50 Z"
            fill="#1E3A8A"
            stroke="#0F172A"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Reflective side trim */}
          <path d="M16 44 Q40 42 62 43" fill="none" stroke="#FACC15" strokeWidth="3" />
        </g>
      );

    case 'life-jacket':
      return (
        <g>
          {/* High-vis orange PFD buoyancy vest */}
          <path
            d="M22 15 L32 15 L35 28 L45 28 L48 15 L58 15 L63 29 L60 65 L20 65 L17 29 Z"
            fill="#F97316"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Flotation panels */}
          <line x1="40" y1="28" x2="40" y2="65" stroke="#1E293B" strokeWidth="2.4" />
          {/* Reflective shoulder patches */}
          <rect x="23" y="19" width="7" height="5" rx="1" fill="#F8FAFC" stroke="#475569" strokeWidth="1.4" />
          <rect x="50" y="19" width="7" height="5" rx="1" fill="#F8FAFC" stroke="#475569" strokeWidth="1.4" />
          {/* Buckled waist straps */}
          <rect x="19" y="40" width="42" height="5" fill="#1E293B" />
          <rect x="35" y="38.5" width="10" height="8" rx="1.5" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.6" />
          <rect x="19" y="53" width="42" height="5" fill="#1E293B" />
          <rect x="35" y="51.5" width="10" height="8" rx="1.5" fill="#94A3B8" stroke="#0F172A" strokeWidth="1.6" />
        </g>
      );

    case 'insulated-gloves':
      return (
        <g>
          {/* High-voltage rubber gauntlet glove */}
          <path
            d="M23 64 L25 43 L19 36 C17 33 20 30 23 32 L28 38 L28 20 C28 17 32 17 32 20 L33 34 L36 16 C36 13 40 13 40 16 L41 34 L44 18 C44 15 48 15 48 18 L49 35 L52 22 C52 19 56 19 56 22 L54 45 L57 64 Z"
            fill="#DC2626"
            stroke="#1E293B"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Yellow insulating inner cuff rim */}
          <rect x="22" y="59" width="36" height="6" rx="2" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
          {/* Voltage lightning badge */}
          <polygon points="42,38 35,48 40,48 37,57 46,45 41,45" fill="#FACC15" stroke="#1E293B" strokeWidth="1.4" strokeLinejoin="round" />
        </g>
      );

    default:
      return null;
  }
}
