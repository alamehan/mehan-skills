import React, {useId} from 'react';

export function MehanSkillsMark({size = 32}: {size?: number}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradFace = `ms-face-${uid}`;
  const gradLip = `ms-lip-${uid}`;

  return (
    <svg
      className="mh-crafted-logo"
      width={size}
      height={size}
      viewBox="4 4 88 88"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradFace} x1="0.16" y1="0" x2="0.84" y2="1">
          <stop offset="0" stopColor="#60a5fa" />
          <stop offset="0.48" stopColor="#2563eb" />
          <stop offset="1" stopColor="#1d4ed8" />
        </linearGradient>
        <linearGradient id={gradLip} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e40af" />
          <stop offset="1" stopColor="#172554" />
        </linearGradient>
      </defs>

      <rect x="4" y="8" width="88" height="84" rx="22" fill={`url(#${gradLip})`} />
      <rect x="4" y="4" width="88" height="83" rx="22" fill={`url(#${gradFace})`} />
      <rect x="11" y="11" width="74" height="69" rx="16" fill="#090d16" fillOpacity="0.22" />

      <g className="mh-logo-p1">
        <rect x="21.5" y="25" width="11.2" height="44.5" rx="5.6" fill="#ffffff" />
      </g>
      <g className="mh-logo-p2">
        <rect x="63.3" y="25" width="11.2" height="31.5" rx="5.6" fill="#ffffff" />
      </g>
      <g className="mh-logo-arch">
        <path
          d="M27.1 28L48 50.8L68.9 28"
          stroke="#ffffff"
          strokeWidth="10.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <circle
        className="mh-logo-ring"
        cx="68.9"
        cy="68.8"
        r="7.4"
        stroke="#34d399"
        strokeWidth="2.2"
        opacity="0"
      />
      <circle className="mh-logo-orb" cx="68.9" cy="68.8" r="5.6" fill="#34d399" />
      <path
        className="mh-logo-spark"
        d="M75.8 57.9 L77 60.7 L79.8 61.9 L77 63.1 L75.8 65.9 L74.6 63.1 L71.8 61.9 L74.6 60.7 Z"
        fill="#fbbf24"
      />
    </svg>
  );
}
