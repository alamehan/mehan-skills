import React, {useId} from 'react';
import {Badge} from '@astryxdesign/core';
import type {ResolvedMehanDna} from '@mehan/astryx/dna';
import {ArrowUpRight} from 'lucide-react';
import type {StudioLang, StudioTab} from '../studioState';

interface VaultDistillManifestoProps {
  lang: StudioLang;
  dna: ResolvedMehanDna;
  mode: 'light' | 'dark';
  skillCount: number;
  totalHeadings: number;
  onNavigateTab: (tab: StudioTab) => void;
  onOpenStory: () => void;
}

function VaultSceneForgeDiorama({
  isId,
  mode,
  accentHex,
  lipHex,
  skillCount,
}: {
  isId: boolean;
  mode: 'light' | 'dark';
  accentHex: string;
  lipHex: string;
  skillCount: number;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const idRawStage = `sf-raw-stage-${uid}`;
  const idForgeStage = `sf-forge-stage-${uid}`;
  const idCraftStage = `sf-craft-stage-${uid}`;
  const idRosFace = `sf-ros-face-${uid}`;
  const idGrnFace = `sf-grn-face-${uid}`;
  const idAmbFace = `sf-amb-face-${uid}`;
  const idVioFace = `sf-vio-face-${uid}`;
  const idSltFace = `sf-slt-face-${uid}`;
  const idHatch = `sf-hatch-${uid}`;

  const railStroke = mode === 'dark' ? '#475569' : '#cbd5e1';
  const railTip = mode === 'dark' ? '#94a3b8' : '#64748b';
  const captionMuted = mode === 'dark' ? '#94a3b8' : '#64748b';

  return (
    <svg
      className="mh-sf-diorama"
      viewBox="0 0 680 298"
      width="100%"
      fill="none"
      aria-hidden="true"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={
        {
          '--sf-accent': accentHex,
          '--sf-accent-lip': lipHex,
        } as React.CSSProperties
      }
    >
      <defs>
        <linearGradient id={idRawStage} x1="0.2" y1="0.06" x2="0.84" y2="0.95">
          <stop offset="0" stopColor="oklch(95.5% 0.014 255)" />
          <stop offset="0.65" stopColor="oklch(91.5% 0.024 14)" />
          <stop offset="1" stopColor="oklch(87.5% 0.038 14)" />
        </linearGradient>

        <linearGradient id={idForgeStage} x1="0.18" y1="0.05" x2="0.85" y2="0.95">
          <stop offset="0" stopColor="oklch(96.2% 0.059 95.6)" />
          <stop offset="0.52" stopColor="oklch(94.2% 0.03 255.6)" />
          <stop offset="1" stopColor="oklch(95% 0.052 163)" />
        </linearGradient>

        <linearGradient id={idCraftStage} x1="0.18" y1="0.05" x2="0.85" y2="0.95">
          <stop offset="0" stopColor="oklch(95.5% 0.025 255.6)" />
          <stop offset="0.65" stopColor="oklch(90.5% 0.052 254.1)" />
          <stop offset="1" stopColor="oklch(84.5% 0.088 252)" />
        </linearGradient>

        <linearGradient id={idRosFace} x1="0.18" y1="0" x2="0.82" y2="1">
          <stop offset="0" stopColor="oklch(71.2% 0.194 13.4)" />
          <stop offset="0.5" stopColor="oklch(64.5% 0.246 16.4)" />
          <stop offset="1" stopColor="oklch(51.4% 0.222 16.9)" />
        </linearGradient>

        <linearGradient id={idGrnFace} x1="0.18" y1="0" x2="0.82" y2="1">
          <stop offset="0" stopColor="oklch(79.2% 0.209 151.7)" />
          <stop offset="0.5" stopColor="oklch(72.3% 0.219 149.6)" />
          <stop offset="1" stopColor="oklch(52.7% 0.154 150.1)" />
        </linearGradient>

        <linearGradient id={idVioFace} x1="0.18" y1="0" x2="0.82" y2="1">
          <stop offset="0" stopColor="oklch(70.2% 0.183 293.5)" />
          <stop offset="1" stopColor="oklch(49.1% 0.27 292.6)" />
        </linearGradient>

        <linearGradient id={idAmbFace} x1="0.18" y1="0" x2="0.82" y2="1">
          <stop offset="0" stopColor="oklch(87.9% 0.169 91.6)" />
          <stop offset="0.5" stopColor="oklch(82.8% 0.189 84.4)" />
          <stop offset="1" stopColor="oklch(75% 0.188 70.1)" />
        </linearGradient>

        <linearGradient id={idSltFace} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#475569" />
          <stop offset="1" stopColor="#1e293b" />
        </linearGradient>

        <pattern
          id={idHatch}
          width="8"
          height="8"
          patternTransform="rotate(-45)"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="8"
            stroke="#93c5fd"
            strokeWidth="1.2"
            opacity="0.55"
          />
        </pattern>
      </defs>

      {/* 1. LEFT STAGE (BEAT 1): REPETITIVE PROMPT ROULETTE */}
      <circle cx="116" cy="94" r="52" fill="#94a3b8" opacity="0.28" />
      <circle
        cx="116"
        cy="90"
        r="52"
        fill={`url(#${idRawStage})`}
        stroke="#ffffff"
        strokeWidth="1.6"
      />
      <g className="mhsf-raw-fragments">
        <rect x="66" y="42" width="12" height="12" rx="3" fill={`url(#${idRosFace})`} />
        <circle cx="166" cy="52" r="5" fill={`url(#${idAmbFace})`} />
      </g>
      <g className="mhsf-raw-card">
        <rect x="62" y="52" width="108" height="68" rx="9" fill="#94a3b8" opacity="0.35" />
        <rect
          x="62"
          y="48"
          width="108"
          height="68"
          rx="9"
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="1.4"
        />
        <circle cx="75" cy="61" r="4" fill="oklch(64.5% 0.246 16.4)" />
        <rect x="85" y="58" width="52" height="6" rx="3" fill="#475569" />
        <rect x="72" y="72" width="86" height="5.5" rx="2.7" fill="#cbd5e1" />
        <rect x="72" y="83" width="74" height="5.5" rx="2.7" fill="#cbd5e1" />
        <rect x="72" y="95" width="62" height="5" rx="2.5" fill="oklch(71.2% 0.194 13.4)" />
      </g>
      <g className="mhsf-pill-raw">
        <rect x="62" y="140.5" width="108" height="24" rx="12" fill="#0f172a" />
        <rect
          x="62"
          y="137"
          width="108"
          height="24"
          rx="12"
          fill={`url(#${idSltFace})`}
          stroke="#ffffff"
          strokeWidth="1.2"
        />
        <circle cx="76" cy="149" r="3.4" fill="oklch(71.2% 0.194 13.4)" />
        <text
          x="122"
          y="153"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="var(--font-family-heading), system-ui, sans-serif"
          fontSize="9.8"
          fontWeight="800"
          letterSpacing="0.04em"
        >
          {isId ? 'PROMPT ULANG' : 'RAW PROMPTS'}
        </text>
      </g>

      {/* 2. CONNECTOR A */}
      <path
        d="M 186 90 C 210 76, 236 104, 262 90"
        stroke={railStroke}
        strokeWidth="2.4"
        strokeDasharray="4 5"
      />
      <path
        className="mhsf-stream-1"
        pathLength={1}
        d="M 186 90 C 210 76, 236 104, 262 90"
        stroke="oklch(64.5% 0.246 16.4)"
        strokeWidth="4"
      />
      <path d="M 255 84 L 264 90 L 255 96" stroke={railTip} strokeWidth="2.4" />

      {/* 3. CENTER STAGE (BEAT 2): MEHAN SYNTHESIS FORGE */}
      <circle cx="340" cy="94" r="54" fill="oklch(82.8% 0.189 84.4)" opacity="0.34" />
      <circle
        cx="340"
        cy="90"
        r="54"
        fill={`url(#${idForgeStage})`}
        stroke="#ffffff"
        strokeWidth="1.6"
      />
      <g className="mhsf-orbit-spin">
        <circle
          cx="340"
          cy="90"
          r="45"
          stroke="#94a3b8"
          strokeWidth="1.2"
          strokeDasharray="4 6"
          opacity="0.55"
        />
        <circle cx="340" cy="45" r="3.4" fill="oklch(64.5% 0.246 16.4)" />
        <circle cx="385" cy="90" r="3.4" fill="oklch(72.3% 0.219 149.6)" />
        <circle cx="340" cy="135" r="3.4" fill="oklch(62.3% 0.214 259.8)" />
        <circle cx="295" cy="90" r="3.4" fill="oklch(70.2% 0.183 293.5)" />
      </g>
      <circle
        className="mhsf-press-ring"
        opacity="0"
        cx="340"
        cy="90"
        r="46"
        style={{stroke: 'var(--sf-accent)'}}
        strokeWidth="2.4"
      />
      <g className="mhsf-sparks">
        <line x1="340" y1="26" x2="340" y2="34" stroke={`url(#${idAmbFace})`} strokeWidth="4" />
        <line x1="312" y1="33" x2="317" y2="40" stroke={`url(#${idAmbFace})`} strokeWidth="3.6" />
        <line x1="368" y1="33" x2="363" y2="40" stroke={`url(#${idAmbFace})`} strokeWidth="3.6" />
        <line x1="340" y1="154" x2="340" y2="146" stroke={`url(#${idAmbFace})`} strokeWidth="4" />
      </g>
      <g className="mhsf-forge-group">
        <g className="mhsf-die-left">
          <rect x="285" y="69" width="42" height="44" rx="12" fill="#4c1d95" />
          <rect
            x="285"
            y="65"
            width="42"
            height="44"
            rx="12"
            fill={`url(#${idVioFace})`}
            stroke="#ffffff"
            strokeWidth="1.2"
          />
          <polygon points="303,79 309,87 303,95 297,87" fill="#ffffff" />
        </g>
        <g className="mhsf-die-right">
          <rect x="353" y="69" width="42" height="44" rx="12" fill="#065f46" />
          <rect
            x="353"
            y="65"
            width="42"
            height="44"
            rx="12"
            fill={`url(#${idGrnFace})`}
            stroke="#ffffff"
            strokeWidth="1.2"
          />
          <polyline points="371,82 366,87 371,92" stroke="#ffffff" strokeWidth="2.2" />
          <polyline points="379,82 384,87 379,92" stroke="#ffffff" strokeWidth="2.2" />
        </g>
        <g className="mhsf-keycap-core">
          <rect
            x="315"
            y="67"
            width="50"
            height="50"
            rx="14"
            style={{fill: 'var(--sf-accent-lip)'}}
          />
          <rect
            x="315"
            y="63"
            width="50"
            height="50"
            rx="14"
            style={{fill: 'var(--sf-accent)'}}
            stroke="#ffffff"
            strokeWidth="1.6"
          />
          <path
            d="M327 98 V77 L340 89.5 L353 77 V98"
            stroke="#ffffff"
            strokeWidth="5"
          />
          <circle cx="353" cy="99" r="3.2" fill="#34d399" />
        </g>
      </g>

      {/* 4. CONNECTOR B */}
      <path
        d="M 418 90 C 442 104, 468 76, 492 90"
        stroke={railStroke}
        strokeWidth="2.4"
        strokeDasharray="4 5"
      />
      <path
        className="mhsf-stream-2"
        pathLength={1}
        d="M 418 90 C 442 104, 468 76, 492 90"
        style={{stroke: 'var(--sf-accent)'}}
        strokeWidth="4"
      />
      <path d="M 485 84 L 494 90 L 485 96" stroke={railTip} strokeWidth="2.4" />

      {/* 5. RIGHT STAGE (BEAT 3): PORTABLE SKILL.MD VAULT */}
      <circle cx="564" cy="94" r="52" style={{fill: 'var(--sf-accent)'}} opacity="0.2" />
      <circle
        cx="564"
        cy="90"
        r="52"
        fill={`url(#${idCraftStage})`}
        stroke="#ffffff"
        strokeWidth="1.6"
      />
      <circle
        className="mhsf-crafted-ring"
        opacity="0"
        cx="564"
        cy="90"
        r="48"
        style={{stroke: 'var(--sf-accent)'}}
        strokeWidth="2.2"
      />
      <g className="mhsf-crafted-float">
        <g className="mhsf-crafted-card">
          <rect x="500" y="42" width="128" height="86" rx="10" fill={`url(#${idHatch})`} />
          <rect
            x="500"
            y="42"
            width="128"
            height="86"
            rx="10"
            style={{stroke: 'var(--sf-accent)'}}
            strokeWidth="1.6"
            strokeOpacity="0.55"
          />
          <rect x="496" y="38" width="8" height="8" rx="2.2" fill="#ffffff" style={{stroke: 'var(--sf-accent)'}} strokeWidth="1.8" />
          <rect x="624" y="38" width="8" height="8" rx="2.2" fill="#ffffff" style={{stroke: 'var(--sf-accent)'}} strokeWidth="1.8" />
          <rect x="496" y="124" width="8" height="8" rx="2.2" fill="#ffffff" style={{stroke: 'var(--sf-accent)'}} strokeWidth="1.8" />
          <rect x="624" y="124" width="8" height="8" rx="2.2" fill="#ffffff" style={{stroke: 'var(--sf-accent)'}} strokeWidth="1.8" />

          <rect x="506" y="50.5" width="116" height="73" rx="11" fill="#64748b" opacity="0.32" />
          <rect
            x="506"
            y="47"
            width="116"
            height="73"
            rx="11"
            fill="#ffffff"
            stroke="#e2e8f0"
            strokeWidth="1.2"
          />
          <rect
            x="514"
            y="56"
            width="100"
            height="21"
            rx="6.5"
            style={{fill: 'var(--sf-accent-lip)'}}
          />
          <rect
            x="514"
            y="53.5"
            width="100"
            height="20.5"
            rx="6.5"
            style={{fill: 'var(--sf-accent)'}}
          />
          <polyline points="522,60.5 526.5,64 522,67.5" stroke="#fde047" strokeWidth="2" />
          <line x1="529" y1="67.5" x2="535" y2="67.5" stroke="#fde047" strokeWidth="2" />
          <text
            x="573"
            y="67.2"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="var(--font-family-code), monospace"
            fontSize="9.8"
            fontWeight="700"
          >
            SKILL.md
          </text>

          <rect x="514" y="83" width="72" height="5.5" rx="2.7" style={{fill: 'var(--sf-accent)'}} />
          <rect x="514" y="93" width="64" height="5.5" rx="2.7" fill="oklch(72.3% 0.219 149.6)" />
          <rect x="514" y="103" width="52" height="5.5" rx="2.7" fill="oklch(70.2% 0.183 293.5)" />

          <circle cx="601" cy="96" r="10.5" fill={`url(#${idGrnFace})`} stroke="#ffffff" strokeWidth="1.4" />
          <polyline points="596.5,96 599.8,99.5 606,92.8" stroke="#ffffff" strokeWidth="2.2" />

          <path
            d="M 616 44 Q 617.2 50.8 624 52 Q 617.2 53.2 616 60 Q 614.8 53.2 608 52 Q 614.8 50.8 616 44 Z"
            fill="#fbbf24"
            stroke="#ffffff"
            strokeWidth="1"
          />
        </g>
      </g>

      <g className="mhsf-pill-crafted">
        <rect
          x="500"
          y="140.5"
          width="128"
          height="24"
          rx="12"
          style={{fill: 'var(--sf-accent-lip)'}}
        />
        <rect
          x="500"
          y="137"
          width="128"
          height="24"
          rx="12"
          style={{fill: 'var(--sf-accent)'}}
          stroke="#ffffff"
          strokeWidth="1.2"
        />
        <circle cx="515" cy="149" r="3.6" fill="#4ade80" />
        <text
          x="571"
          y="153"
          textAnchor="middle"
          fill="#ffffff"
          fontFamily="var(--font-family-heading), system-ui, sans-serif"
          fontSize="9.8"
          fontWeight="800"
          letterSpacing="0.04em"
        >
          {isId ? `${skillCount} SKILL SIAP PAKAI` : `${skillCount} READY SKILLS`}
        </text>
      </g>

      {/* Stage Captions */}
      <text
        x="116"
        y="181"
        textAnchor="middle"
        fill={captionMuted}
        fontFamily="var(--font-family-body), system-ui, sans-serif"
        fontSize="12"
        fontWeight="600"
      >
        {isId ? 'Tanpa Skill · prompt berulang' : 'Without Skills · prompt roulette'}
      </text>
      <text
        x="340"
        y="181"
        textAnchor="middle"
        fill={captionMuted}
        fontFamily="var(--font-family-body), system-ui, sans-serif"
        fontSize="12"
        fontWeight="600"
      >
        {isId ? 'Tempaan sintesis Mehan' : 'Mehan synthesis forge'}
      </text>
      <text
        x="564"
        y="181"
        textAnchor="middle"
        style={{fill: 'var(--color-text-accent)'}}
        fontFamily="var(--font-family-body), system-ui, sans-serif"
        fontSize="12"
        fontWeight="700"
      >
        {isId ? 'Mehan Skills · siap pakai' : 'Mehan Skills · drop-in vault'}
      </text>

      {/* 6. LOWER STAGE (BEAT 4): 5 CONVERGING STREAM ARROWS INTO 2.5D CRAFT GEM */}
      <path
        d="M 164 196 C 158 214, 198 224, 218 238 C 232 248, 266 254, 294 263"
        stroke={railStroke}
        strokeWidth="2.1"
      />
      <path
        className="mhsf-funnel-pulse"
        pathLength={1}
        d="M 164 196 C 158 214, 198 224, 218 238 C 232 248, 266 254, 294 263"
        stroke="oklch(71.2% 0.194 13.4)"
        strokeWidth="3.6"
      />
      <path d="M 286 263 L 295 264 L 291 255" stroke={railTip} strokeWidth="2.1" />

      <path
        d="M 252 192 C 244 210, 272 224, 284 240 C 290 248, 304 254, 314 260"
        stroke={railStroke}
        strokeWidth="2.1"
      />
      <path
        className="mhsf-funnel-pulse"
        pathLength={1}
        d="M 252 192 C 244 210, 272 224, 284 240 C 290 248, 304 254, 314 260"
        stroke="oklch(70.2% 0.183 293.5)"
        strokeWidth="3.6"
      />
      <path d="M 306 259 L 315 261 L 313 252" stroke={railTip} strokeWidth="2.1" />

      <path
        d="M 340 186 C 336 206, 344 226, 340 250"
        stroke={railStroke}
        strokeWidth="2.2"
      />
      <path
        className="mhsf-funnel-pulse"
        pathLength={1}
        d="M 340 186 C 336 206, 344 226, 340 250"
        stroke="oklch(82.8% 0.189 84.4)"
        strokeWidth="3.8"
      />
      <path d="M 334.5 243 L 340 251.5 L 345.5 243" stroke={railTip} strokeWidth="2.2" />

      <path
        d="M 428 192 C 436 210, 408 224, 396 240 C 390 248, 376 254, 366 260"
        stroke={railStroke}
        strokeWidth="2.1"
      />
      <path
        className="mhsf-funnel-pulse"
        pathLength={1}
        d="M 428 192 C 436 210, 408 224, 396 240 C 390 248, 376 254, 366 260"
        stroke="oklch(79.2% 0.209 151.7)"
        strokeWidth="3.6"
      />
      <path d="M 367 252 L 365 261 L 374 259" stroke={railTip} strokeWidth="2.1" />

      <path
        d="M 516 196 C 522 214, 482 224, 462 238 C 448 248, 414 254, 386 263"
        stroke={railStroke}
        strokeWidth="2.1"
      />
      <path
        className="mhsf-funnel-pulse"
        pathLength={1}
        d="M 516 196 C 522 214, 482 224, 462 238 C 448 248, 414 254, 386 263"
        style={{stroke: 'var(--sf-accent)'}}
        strokeWidth="3.6"
      />
      <path d="M 389 255 L 385 264 L 394 263" stroke={railTip} strokeWidth="2.1" />

      <circle
        className="mhsf-gem-ring"
        opacity="0"
        cx="340"
        cy="274"
        r="20"
        style={{stroke: 'var(--sf-accent)'}}
        strokeWidth="2.4"
      />
      <g className="mhsf-gem-sparks">
        <path
          d="M 308 265 Q 309.1 271.9 316 273 Q 309.1 274.1 308 281 Q 306.9 274.1 300 273 Q 306.9 271.9 308 265 Z"
          fill={`url(#${idAmbFace})`}
          stroke="#ffffff"
          strokeWidth="0.8"
        />
        <path
          d="M 372 265 Q 373.1 271.9 380 273 Q 373.1 274.1 372 281 Q 370.9 274.1 364 273 Q 370.9 271.9 372 265 Z"
          fill={`url(#${idAmbFace})`}
          stroke="#ffffff"
          strokeWidth="0.8"
        />
      </g>
      <g className="mhsf-gem">
        <polygon
          transform="translate(0 3)"
          points="328,260 352,260 360,270 340,291 320,270"
          style={{fill: 'var(--sf-accent-lip)'}}
        />
        <polygon
          points="328,260 352,260 360,270 340,291 320,270"
          style={{fill: 'var(--sf-accent)'}}
          stroke="#ffffff"
          strokeWidth="1.5"
        />
        <polygon
          points="333,260 347,260 351,270 329,270"
          fill="#ffffff"
          opacity="0.88"
        />
        <line x1="320" y1="270" x2="360" y2="270" stroke="#ffffff" strokeWidth="1.2" opacity="0.9" />
      </g>
    </svg>
  );
}

function SpineConnector({accentHex}: {accentHex: string}) {
  return (
    <svg className="mh-sf-tick" viewBox="0 0 16 26" fill="none" aria-hidden="true">
      <line
        x1="8"
        y1="2"
        x2="8"
        y2="24"
        stroke="currentColor"
        strokeOpacity="0.24"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        className="mh-sf-stream-down"
        x1="8"
        y1="2"
        x2="8"
        y2="24"
        stroke={accentHex}
        strokeWidth="2.2"
        strokeDasharray="6 12"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VaultDistillManifesto({
  lang,
  dna,
  mode,
  skillCount,
  totalHeadings,
  onNavigateTab,
  onOpenStory,
}: VaultDistillManifestoProps) {
  const isId = lang === 'id';
  const accentHex = dna.accent.accentLight;
  const lipHex = dna.accent.buttonLip;

  return (
    <section className="mh-effort-canvas" aria-labelledby="mh-vault-effort-heading">
      <VaultSceneForgeDiorama
        isId={isId}
        mode={mode}
        accentHex={accentHex}
        lipHex={lipHex}
        skillCount={skillCount}
      />

      <div className="mh-thesis-compact">
        <Badge
          variant="purple"
          label={
            isId
              ? 'Sintesis Rekayasa Nyata × Standar Satu-File'
              : 'Real Production Synthesis × Single-File Craft'
          }
        />
        <h2 id="mh-vault-effort-heading" className="mh-thesis-heading">
          {isId
            ? 'Ratusan prompt produksi & kerangka kerja — dipadatkan jadi koleksi skill siap pakai.'
            : 'Hundreds of real prompts & engineering frameworks — distilled into drop-in skills.'}
        </h2>
      </div>

      <div
        className="mh-distill-spine"
        role="list"
        aria-label={isId ? 'Ringkasan distilasi Mehan Skills' : 'Mehan Skills vault distillation'}
      >
        <div className="mh-distill-row" role="listitem">
          <button
            type="button"
            className="mh-distill-center mh-distill-jump"
            onClick={() => onNavigateTab('simulator')}
          >
            <div className="mh-funnel-number mh-stat-blue">750+</div>
            <div className="mh-funnel-label">
              <span>
                {isId
                  ? 'Prompt Produksi & Sesi Lintas Proyek'
                  : 'Real Production Prompts & Multi-Repo Sessions'}
              </span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </div>
          </button>
        </div>

        <SpineConnector accentHex={accentHex} />

        <div className="mh-distill-row" role="listitem">
          <button
            type="button"
            className="mh-distill-center mh-distill-jump"
            onClick={() => onNavigateTab('skills')}
          >
            <div className="mh-funnel-number mh-stat-purple">{`${totalHeadings}+`}</div>
            <div className="mh-funnel-label">
              <span>
                {isId
                  ? 'Bab Hukum, Tahapan & Guardrail Teruji'
                  : 'Distilled Laws, Phases & Playbook Sections'}
              </span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </div>
          </button>
        </div>

        <SpineConnector accentHex={accentHex} />

        <div className="mh-distill-row" role="listitem">
          <button
            type="button"
            className="mh-distill-center mh-distill-jump"
            onClick={() => onNavigateTab('skills')}
          >
            <div className="mh-funnel-number mh-stat-green">{skillCount}</div>
            <div className="mh-funnel-label">
              <span>
                {isId ? 'Koleksi Skill Mandiri di Vault' : 'Self-Contained Vault Skills'}
              </span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </div>
          </button>
        </div>

        <SpineConnector accentHex={accentHex} />

        <div className="mh-distill-row" role="listitem">
          <div className="mh-distill-center">
            <div className="mh-funnel-number mh-stat-accent">1</div>
            <div className="mh-funnel-label">
              {isId
                ? 'File SKILL.md per Skill · Nol Dependensi'
                : 'SKILL.md File per Skill · Zero Dependencies'}
            </div>
            <div className="mh-distill-stack-pills">
              <span>Antigravity</span>
              <span>Claude Code</span>
              <span>Cursor</span>
              <span>Codex</span>
              <span>{isId ? 'Chat AI Web' : 'Web AI Chat'}</span>
            </div>
          </div>
        </div>
      </div>

      <button type="button" className="mh-story-trigger-btn" onClick={onOpenStory}>
        <span>
          {isId
            ? 'Baca 5 aliran silsilah metodologi & cerita perancangannya'
            : 'Read the 5-stream methodology lineage & craft story'}
        </span>
        <ArrowUpRight size={14} aria-hidden="true" />
      </button>
    </section>
  );
}
