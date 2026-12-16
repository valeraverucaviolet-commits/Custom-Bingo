import React from 'react';

export function renderEmergencyAndMandatoryGraphic(iconKey: string): React.ReactNode | null {
  switch (iconKey) {
    // GREEN EMERGENCY SIGNS (10 items)
    case 'first-aid':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <rect x="16" y="16" width="48" height="48" rx="4" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M34 22 H46 V34 H58 V46 H46 V58 H34 V46 H22 V34 H34 Z" fill="#FFFFFF" />
        </g>
      );

    case 'emergency-exit':
      return (
        <g>
          <rect x="8" y="18" width="64" height="44" rx="5" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <rect x="11" y="21" width="58" height="38" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
          <rect x="47" y="25" width="16" height="30" fill="#FFFFFF" />
          <rect x="50" y="28" width="10" height="24" fill="#128048" />
          <circle cx="27" cy="29" r="3.5" fill="#FFFFFF" />
          <path
            d="M17 37 L24 35 L31 37 L35 33 M26 36 L24 46 L17 53 M26 45 L33 54"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M36 42 H44 M41 38 L45 42 L41 46" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'eye-wash':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <path d="M53 18 H57 V22 H61 V26 H57 V30 H53 V26 H49 V22 H53 Z" fill="#FFFFFF" />
          <path d="M21 25 Q33 17 45 25 Q33 33 21 25 Z" fill="#FFFFFF" />
          <circle cx="33" cy="25" r="3.5" fill="#128048" />
          <path d="M27 33 L24 45 M33 34 L33 46 M39 33 L42 45" stroke="#FFFFFF" strokeWidth="2.2" strokeDasharray="2 3" strokeLinecap="round" />
          <path d="M22 48 H44 L39 55 H27 Z" fill="#FFFFFF" />
          <rect x="31" y="54" width="4" height="9" fill="#FFFFFF" />
        </g>
      );

    case 'assembly-point':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <path d="M17 17 L26 26 M21 26 H26 V21" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M63 17 L54 26 M59 26 H54 V21" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17 63 L26 54 M21 54 H26 V59" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M63 63 L54 54 M59 54 H54 V59" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="40" cy="31" r="3.5" fill="#FFFFFF" />
          <path d="M34 48 V39 C34 36 46 36 46 39 V48 Z" fill="#FFFFFF" />
          <circle cx="30" cy="35" r="3" fill="#FFFFFF" />
          <path d="M25 49 V42 C25 40 33 40 33 42 V49 Z" fill="#FFFFFF" />
          <circle cx="50" cy="35" r="3" fill="#FFFFFF" />
          <path d="M47 49 V42 C47 40 55 40 55 42 V49 Z" fill="#FFFFFF" />
        </g>
      );

    case 'safety-shower':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <path d="M53 18 H57 V22 H61 V26 H57 V30 H53 V26 H49 V22 H53 Z" fill="#FFFFFF" />
          <path d="M22 22 H40 V28" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M33 28 L47 28 L44 33 L36 33 Z" fill="#FFFFFF" />
          <path d="M35 37 L32 45 M40 37 L40 46 M45 37 L48 45" stroke="#FFFFFF" strokeWidth="2.3" strokeDasharray="3 3" strokeLinecap="round" />
          <circle cx="40" cy="51" r="3.5" fill="#FFFFFF" />
          <path d="M33 63 C33 56 47 56 47 63" fill="#FFFFFF" />
        </g>
      );

    case 'exit-left':
      return (
        <g>
          <rect x="8" y="18" width="64" height="44" rx="5" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <rect x="11" y="21" width="58" height="38" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M31 40 H16 M22 33 L15 40 L22 47" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="46" y="25" width="15" height="30" fill="#FFFFFF" />
          <circle cx="38" cy="30" r="3.2" fill="#FFFFFF" />
          <path d="M36 35 L33 46 L42 46 L40 54" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'aed-station':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <path
            d="M40 57 C40 57 20 45 20 31 C20 24 26 20 32 20 C36 20 39 23 40 26 C41 23 44 20 48 20 C54 20 60 24 60 31 C60 45 40 57 40 57 Z"
            fill="#FFFFFF"
          />
          <polygon points="42,27 34,40 40,40 37,51 47,37 41,37" fill="#128048" />
          <path d="M56 17 H59 V20 H62 V23 H59 V26 H56 V23 H53 V20 H56 Z" fill="#FFFFFF" />
        </g>
      );

    case 'stretcher':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <path d="M37 18 H43 V24 H49 V30 H43 V36 H37 V30 H31 V24 H37 Z" fill="#FFFFFF" />
          <line x1="18" y1="53" x2="62" y2="53" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="24" cy="45" r="3.5" fill="#FFFFFF" />
          <rect x="30" y="45" width="26" height="5" rx="2" fill="#FFFFFF" />
          <circle cx="24" cy="59" r="3" fill="#FFFFFF" />
          <circle cx="56" cy="59" r="3" fill="#FFFFFF" />
        </g>
      );

    case 'emergency-phone':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <path d="M53 18 H57 V22 H61 V26 H57 V30 H53 V26 H49 V22 H53 Z" fill="#FFFFFF" />
          {/* Handset */}
          <path
            d="M24 26 C21 29 21 36 27 44 C33 52 40 58 46 57 C49 56 53 53 53 50 C53 48 48 44 46 44 C44 44 42 46 40 46 C37 45 33 41 32 37 C32 35 34 33 34 31 C34 29 30 24 28 24 C26 24 25 25 24 26 Z"
            fill="#FFFFFF"
          />
          {/* Ring waves */}
          <path d="M40 28 Q45 28 45 33" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M40 22 Q51 22 51 33" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      );

    case 'drinking-water':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          {/* Faucet */}
          <path d="M22 25 H41 V32" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="30" y1="20" x2="38" y2="20" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="34" y1="20" x2="34" y2="25" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Droplet */}
          <path d="M41 35 C41 35 37 40 37 42.5 A4 4 0 0 0 45 42.5 C45 40 41 35 41 35 Z" fill="#FFFFFF" />
          {/* Cup */}
          <path d="M31 49 H51 L48 62 H34 Z" fill="#FFFFFF" />
        </g>
      );

    case 'exit-right':
      return (
        <g>
          <rect x="8" y="18" width="64" height="44" rx="5" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <rect x="11" y="21" width="58" height="38" rx="3" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
          <rect x="17" y="25" width="15" height="30" fill="#FFFFFF" />
          <circle cx="40" cy="30" r="3.2" fill="#FFFFFF" />
          <path d="M42 35 L45 46 L36 46 L38 54" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M49 40 H64 M58 33 L65 40 L58 47" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'exit-down':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          {/* Stairs */}
          <path d="M22 36 H32 V44 H42 V52 H52 V60 H60" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinejoin="round" />
          {/* Descending figure */}
          <circle cx="38" cy="23" r="3.5" fill="#FFFFFF" />
          <path d="M36 28 L34 38 L44 43 M34 33 L45 34" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Down-right arrow */}
          <path d="M20 46 L34 60 M26 60 H34 V52" fill="none" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'first-aid-kit':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          {/* Handle */}
          <path d="M32 28 V23 Q32 20 35 20 H45 Q48 20 48 23 V28" fill="none" stroke="#FFFFFF" strokeWidth="3" />
          {/* White kit case */}
          <rect x="20" y="28" width="40" height="30" rx="4" fill="#FFFFFF" />
          {/* Green cross inside */}
          <path d="M36 33 H44 V39 H50 V47 H44 V53 H36 V47 H30 V39 H36 Z" fill="#128048" />
        </g>
      );

    case 'emergency-window':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          {/* Window frame */}
          <rect x="20" y="20" width="40" height="40" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="3.5" />
          <line x1="40" y1="20" x2="40" y2="60" stroke="#FFFFFF" strokeWidth="2.2" />
          <line x1="20" y1="40" x2="60" y2="40" stroke="#FFFFFF" strokeWidth="2.2" />
          {/* Escape arrow out */}
          <path d="M27 51 L51 27 M41 27 H51 V37" fill="none" stroke="#FACC15" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'break-glass-exit':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          {/* Glass box with crack */}
          <rect x="19" y="22" width="26" height="36" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M32 34 L25 27 M32 34 L39 29 M32 34 L27 45 M32 34 L41 43" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          {/* Hammer */}
          <path d="M47 46 L59 58" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <rect x="44" y="34" width="16" height="8" rx="1.5" transform="rotate(-45 52 38)" fill="#FFFFFF" />
        </g>
      );

    case 'rescue-ladder':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          <line x1="30" y1="19" x2="30" y2="61" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <line x1="50" y1="19" x2="50" y2="61" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <line x1="30" y1="26" x2="50" y2="26" stroke="#FFFFFF" strokeWidth="3.2" />
          <line x1="30" y1="35" x2="50" y2="35" stroke="#FFFFFF" strokeWidth="3.2" />
          <line x1="30" y1="44" x2="50" y2="44" stroke="#FFFFFF" strokeWidth="3.2" />
          <line x1="30" y1="53" x2="50" y2="53" stroke="#FFFFFF" strokeWidth="3.2" />
        </g>
      );

    case 'safe-refuge':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          {/* Protective roof */}
          <path d="M19 34 L40 19 L61 34" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Safe person inside */}
          <circle cx="40" cy="36" r="4.5" fill="#FFFFFF" />
          <path d="M31 58 V46 C31 43 49 43 49 46 V58 Z" fill="#FFFFFF" />
        </g>
      );

    case 'first-aid-room':
      return (
        <g>
          <rect x="12" y="12" width="56" height="56" rx="7" fill="#128048" stroke="#0B5D33" strokeWidth="2" />
          {/* Cross top-right */}
          <path d="M51 17 H55 V21 H59 V25 H55 V29 H51 V25 H47 V21 H51 Z" fill="#FFFFFF" />
          {/* Medical cot / bed */}
          <circle cx="26" cy="40" r="4" fill="#FFFFFF" />
          <path d="M32 44 H58 V49 H22 V44 Z" fill="#FFFFFF" />
          <path d="M20 35 V59 M60 44 V59 M20 52 H60" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    // BLUE MANDATORY SIGNS (18 items)
    case 'blue-hearing':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="40" cy="41" r="11" fill="#FFFFFF" />
          <path d="M24 41 C24 22, 56 22, 56 41" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="21" y="34" width="6" height="14" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <rect x="53" y="34" width="6" height="14" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
        </g>
      );

    case 'blue-hardhat':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M24 37 C24 24, 56 24, 56 37 Z" fill="#FFFFFF" />
          <rect x="21" y="36" width="38" height="4" rx="2" fill="#FFFFFF" />
          <path d="M28 42 C28 53, 52 53, 52 42" fill="#FFFFFF" opacity="0.92" />
        </g>
      );

    case 'blue-glasses':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path
            d="M21 35 H59 V43 Q56 50 47 50 Q42 50 40 44 Q38 50 33 50 Q24 50 21 43 Z"
            fill="#FFFFFF"
          />
          <circle cx="31" cy="42" r="5" fill="#0284C7" />
          <circle cx="49" cy="42" r="5" fill="#0284C7" />
        </g>
      );

    case 'blue-gloves':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path
            d="M28 57 L28 41 L23 36 C21 34 23 31 26 33 L30 37 L30 23 C30 21 34 21 34 23 L34 35 L36 20 C36 18 40 18 40 20 L40 35 L43 21 C43 19 47 19 47 21 L47 36 L50 25 C50 23 54 23 54 25 L52 47 L50 57 Z"
            fill="#FFFFFF"
          />
        </g>
      );

    case 'blue-boots':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M25 22 H40 L42 43 L56 47 C59 48 59 54 55 54 H25 Z" fill="#FFFFFF" />
          <rect x="25" y="56" width="31" height="3.5" rx="1" fill="#FFFFFF" />
        </g>
      );

    case 'blue-mask':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="40" cy="34" r="12" fill="#FFFFFF" />
          <path d="M28 38 Q40 34 52 38 Q51 52 40 54 Q29 52 28 38 Z" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="40" cy="44" r="3" fill="#FFFFFF" />
        </g>
      );

    case 'wash-hands':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M24 25 H41 V31" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <line x1="41" y1="34" x2="41" y2="42" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="3 3" />
          <path d="M25 49 Q34 44 43 49 L55 45 Q57 50 51 54 L34 56 Q26 55 25 49 Z" fill="#FFFFFF" />
        </g>
      );

    case 'blue-vest':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path
            d="M29 22 L35 22 L37 31 L43 31 L45 22 L51 22 L56 32 L53 35 L53 58 L27 58 L27 35 L24 32 Z"
            fill="#FFFFFF"
          />
          <rect x="27" y="42" width="26" height="3.5" fill="#0284C7" />
          <rect x="27" y="50" width="26" height="3.5" fill="#0284C7" />
          <line x1="40" y1="31" x2="40" y2="58" stroke="#0284C7" strokeWidth="2" />
        </g>
      );

    case 'blue-harness':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="40" cy="24" r="5" fill="#FFFFFF" />
          <path d="M31 31 H49 L51 47 H46 V59 H41 V48 H39 V59 H34 V47 H29 Z" fill="#FFFFFF" />
          <path d="M33 31 L47 45 M47 31 L33 45" stroke="#0284C7" strokeWidth="2.8" />
          <line x1="30" y1="44" x2="50" y2="44" stroke="#0284C7" strokeWidth="2.6" />
        </g>
      );

    case 'blue-faceshield':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M26 27 C26 20 54 20 54 27 V31 H26 Z" fill="#FFFFFF" />
          <path d="M27 33 H53 L50 55 Q40 60 30 55 Z" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinejoin="round" />
          <circle cx="40" cy="42" r="7" fill="#FFFFFF" opacity="0.85" />
        </g>
      );

    case 'blue-apron':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M34 25 C34 19 46 19 46 25" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M32 25 H48 L50 37 L55 40 V58 H25 V40 L30 37 Z" fill="#FFFFFF" />
        </g>
      );

    case 'blue-coveralls':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M33 21 H47 L56 29 L53 36 L48 33 V59 H42 L40 44 L38 59 H32 V33 L27 36 L24 29 Z" fill="#FFFFFF" />
        </g>
      );

    case 'blue-earplugs':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M29 49 C29 59 51 59 51 49" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M26 48 L24 30 Q29 24 34 30 L32 48 Z" fill="#FFFFFF" />
          <path d="M48 48 L46 30 Q51 24 56 30 L54 48 Z" fill="#FFFFFF" />
        </g>
      );

    case 'blue-welding':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M26 27 C26 19 54 19 54 27 L55 50 Q40 59 25 50 Z" fill="#FFFFFF" />
          <rect x="30" y="31" width="20" height="10" rx="2" fill="#0284C7" />
        </g>
      );

    case 'blue-read-manual':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="40" cy="26" r="5" fill="#FFFFFF" />
          <path d="M22 36 Q31 33 40 38 Q49 33 58 36 V54 Q49 51 40 56 Q31 51 22 54 Z" fill="#FFFFFF" />
          <line x1="40" y1="38" x2="40" y2="56" stroke="#0284C7" strokeWidth="2.2" />
        </g>
      );

    case 'blue-disconnect':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          {/* Plug pulling left */}
          <rect x="38" y="33" width="14" height="14" rx="3" fill="#FFFFFF" />
          <line x1="30" y1="36" x2="38" y2="36" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="30" y1="44" x2="38" y2="44" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <path d="M52 40 H58" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M27 40 H20 M24 36 L20 40 L24 44" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );

    case 'blue-handrail':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          {/* Sloped rail */}
          <line x1="22" y1="46" x2="58" y2="26" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          {/* Hand gripping rail */}
          <circle cx="42" cy="35" r="5.5" fill="#FFFFFF" />
          {/* Stairs below */}
          <path d="M25 56 H35 V50 H45 V44 H55" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinejoin="round" />
        </g>
      );

    case 'blue-keep-locked':
      return (
        <g>
          <circle cx="40" cy="40" r="29" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
          <circle cx="40" cy="40" r="25" fill="none" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M31 37 V30 C31 24 49 24 49 30 V37" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
          <rect x="26" y="37" width="28" height="20" rx="3" fill="#FFFFFF" />
          <circle cx="40" cy="45" r="3" fill="#0284C7" />
          <rect x="38.8" y="47" width="2.4" height="5" fill="#0284C7" />
        </g>
      );

    default:
      return null;
  }
}
