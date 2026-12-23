import React from "react";

export function PlaneIcon({
  size = 18,
  color = "#85654D",
  style,
}: {
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
      style={style}
    >
      <path d="M2 12 L22 4 L15 21 L12 14 Z" />
      <path d="M12 14 L22 4" />
    </svg>
  );
}

export function ArrowRightIcon({ color = "currentColor" }: { color?: string }) {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true">
      <path d="M1 6h15M11 1l5 5-5 5" stroke={color} strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function CloseIcon({ size = 18, color = "#3A2A21" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true">
      <path
        d="M3 3l12 12M15 3L3 15"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TravelDoodle() {
  return (
    <div aria-hidden="true" style={{ maxWidth: 1320, margin: "0 auto", padding: "18px 24px 10px" }}>
      <svg
        viewBox="0 0 1320 118"
        width="100%"
        height="118"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        stroke="#C29A7E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ display: "block" }}
      >
        <path
          d="M70 86 C 250 20, 420 112, 650 66 S 1000 18, 1150 48"
          strokeDasharray="2 9"
        />
        <circle cx="70" cy="86" r="5" fill="#C29A7E" stroke="none" />
        <path
          d="M70 78 a10 10 0 0 0-10 10c0 8 10 18 10 18s10-10 10-18a10 10 0 0 0-10-10z"
          transform="translate(0 -28)"
        />
        <g transform="translate(1158 26) rotate(12)">
          <path d="M0 18 L34 6 L22 34 L17 22 Z" />
          <path d="M17 22 L34 6" />
        </g>
        <g transform="translate(170 18)">
          <path d="M14 92 Q10 60 24 30" />
          <path d="M24 30 q-22 -8 -36 6" />
          <path d="M24 30 q-12 -20 -32 -18" />
          <path d="M24 30 q8 -22 30 -20" />
          <path d="M24 30 q22 -4 32 14" />
          <path d="M24 30 q2 -20 -6 -28" />
          <path d="M-6 92 h44" />
        </g>
        <g transform="translate(372 24)">
          <circle cx="0" cy="0" r="11" />
          <path d="M0 -20v-6M0 20v6M-20 0h-6M20 0h6M-14 -14l-4 -4M14 14l4 4M-14 14l-4 4M14 -14l4 -4" />
        </g>
        <g transform="translate(520 40)">
          <path d="M0 64 L42 10 L66 40 L84 22 L124 64" />
          <path d="M30 25 l12 -15 l10 13" />
          <path d="M-10 64 h146" />
        </g>
        <path d="M770 28 q7 -7 14 0 q7 -7 14 0" />
        <path d="M808 44 q5 -5 10 0 q5 -5 10 0" />
        <g transform="translate(900 74)">
          <path d="M0 10 q12 -10 24 0 t24 0 t24 0 t24 0" />
          <path d="M14 24 q12 -10 24 0 t24 0 t24 0" />
        </g>
        <g transform="translate(1040 76)">
          <rect x="0" y="6" width="34" height="26" rx="4" />
          <path d="M11 6 V0 h12 v6" />
          <path d="M0 16 h34" />
          <circle cx="8" cy="35" r="2.5" />
          <circle cx="26" cy="35" r="2.5" />
        </g>
        <g transform="translate(1262 70)">
          <circle cx="0" cy="0" r="20" />
          <path d="M0 -13 L5 0 L0 13 L-5 0 Z" />
          <path d="M0 -26v4M0 22v4M-26 0h4M22 0h4" />
        </g>
      </svg>
    </div>
  );
}

export function Barcode({ width = 150, height = 44 }: { width?: number; height?: number }) {
  return (
    <svg width={width} height={height} viewBox="0 0 150 44" fill="#6B4F3A" aria-hidden="true">
      <rect x="0" y="0" width="1.5" height="44" />
      <rect x="6.0" y="0" width="1.5" height="44" />
      <rect x="10.5" y="0" width="4.5" height="44" />
      <rect x="19.5" y="0" width="1.5" height="44" />
      <rect x="25.5" y="0" width="1.5" height="44" />
      <rect x="30.0" y="0" width="3" height="44" />
      <rect x="37.5" y="0" width="1.5" height="44" />
      <rect x="41.0" y="0" width="4.5" height="44" />
      <rect x="50.0" y="0" width="4.5" height="44" />
      <rect x="57.5" y="0" width="1.5" height="44" />
      <rect x="61.0" y="0" width="1.5" height="44" />
      <rect x="67.0" y="0" width="4.5" height="44" />
      <rect x="76.0" y="0" width="1.5" height="44" />
      <rect x="82.0" y="0" width="1.5" height="44" />
      <rect x="85.5" y="0" width="1.5" height="44" />
      <rect x="90.0" y="0" width="1.5" height="44" />
      <rect x="94.5" y="0" width="4.5" height="44" />
      <rect x="103.5" y="0" width="4.5" height="44" />
      <rect x="112.5" y="0" width="4.5" height="44" />
      <rect x="120.0" y="0" width="4.5" height="44" />
      <rect x="126.5" y="0" width="3" height="44" />
      <rect x="131.5" y="0" width="1.5" height="44" />
      <rect x="135.0" y="0" width="4.5" height="44" />
      <rect x="141.5" y="0" width="3" height="44" />
      <rect x="149.0" y="0" width="4.5" height="44" />
    </svg>
  );
}

export function FracspaceSeal({
  className,
  style,
  stroke = "#C29A7E",
  textFill = "#A0806A",
}: {
  className?: string;
  style?: React.CSSProperties;
  stroke?: string;
  textFill?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="110"
      height="110"
      viewBox="0 0 110 110"
      fill="none"
      stroke={stroke}
      strokeWidth="1.4"
      style={style}
    >
      <circle cx="55" cy="55" r="40" />
      <circle cx="55" cy="55" r="32" />
      <path d="M8 50 q12 -8 24 0 t24 0 t24 0 t24 0" />
      <path d="M8 62 q12 -8 24 0 t24 0 t24 0 t24 0" />
      <text
        x="55"
        y="38"
        textAnchor="middle"
        fontSize="9"
        letterSpacing="2"
        fill={textFill}
        stroke="none"
        fontFamily="var(--font-poppins)"
      >
        FRACSPACE
      </text>
      <text
        x="55"
        y="80"
        textAnchor="middle"
        fontSize="9"
        letterSpacing="2"
        fill={textFill}
        stroke="none"
        fontFamily="var(--font-poppins)"
      >
        STAYS
      </text>
    </svg>
  );
}
