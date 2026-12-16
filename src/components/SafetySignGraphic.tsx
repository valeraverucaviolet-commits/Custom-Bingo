import React from 'react';
import { renderPpeGraphic } from './signs/PpeSigns';
import { renderEmergencyAndMandatoryGraphic } from './signs/EmergencyMandatorySigns';
import { renderRedSignGraphic } from './signs/RedSigns';
import { renderYellowAndTrafficGraphic } from './signs/YellowTrafficSigns';

interface SafetySignGraphicProps {
  iconKey: string;
  imageDataUrl?: string;
  label?: string;
  accentHex?: string;
  fallbackText?: string;
  className?: string;
}

export const SafetySignGraphic: React.FC<SafetySignGraphicProps> = ({
  iconKey,
  imageDataUrl,
  label,
  accentHex = '#0F294A',
  fallbackText,
  className = 'w-14 h-14',
}) => {
  if (imageDataUrl) {
    return (
      <img
        src={imageDataUrl}
        alt={label || 'Custom bingo artwork'}
        referrerPolicy="no-referrer"
        className={`${className} object-contain rounded-sm`}
      />
    );
  }

  if (iconKey === 'free-space') {
    return (
      <svg
        viewBox="6 6 68 68"
        preserveAspectRatio="xMidYMid meet"
        className={className}
        aria-hidden="true"
      >
        <polygon
          points="40,8 47,23 64,17 57,33 72,40 57,47 64,63 47,57 40,72 33,57 16,63 23,47 8,40 23,33 16,17 33,23"
          fill="#FACC15"
          stroke="#CA8A04"
          strokeWidth="1.5"
        />
        <path
          d="M40 19 L55 25 V40 C55 51 40 60 40 60 C40 60 25 51 25 40 V25 Z"
          fill="#128048"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M37 31 H43 V37 H49 V43 H43 V49 H37 V43 H31 V37 H37 Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  const content = iconKey
    ? renderPpeGraphic(iconKey) ??
      renderEmergencyAndMandatoryGraphic(iconKey) ??
      renderRedSignGraphic(iconKey) ??
      renderYellowAndTrafficGraphic(iconKey)
    : null;

  if (content) {
    return (
      <svg
        viewBox="6 6 68 68"
        preserveAspectRatio="xMidYMid meet"
        className={className}
        aria-hidden="true"
      >
        {content}
      </svg>
    );
  }

  // Clean custom item monogram fallback when no custom photo is uploaded
  const badgeText = (fallbackText || label?.slice(0, 3) || '★').toUpperCase();
  return (
    <svg
      viewBox="6 6 68 68"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="11"
        y="11"
        width="58"
        height="58"
        rx="12"
        fill={accentHex}
        fillOpacity="0.12"
        stroke={accentHex}
        strokeWidth="3"
      />
      <text
        x="40"
        y="46"
        textAnchor="middle"
        fontSize={badgeText.length > 3 ? '16' : '22'}
        fontWeight="800"
        fill={accentHex}
        fontFamily="Barlow Condensed, sans-serif"
      >
        {badgeText}
      </text>
    </svg>
  );
};
