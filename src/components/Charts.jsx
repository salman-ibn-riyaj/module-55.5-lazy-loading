"use client";

export function BarChart() {
  return (
    <div>
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="4" y="28" width="10" height="16" rx="2" fill="#378ADD" />
        <rect x="19" y="16" width="10" height="28" rx="2" fill="#378ADD" />
        <rect x="34" y="22" width="10" height="22" rx="2" fill="#378ADD" />
      </svg>
      Bar Charts
    </div>
  );
}

export function LineChart() {
  return (
    <div>
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <polyline
          points="4,38 14,24 24,30 34,12 44,20"
          stroke="#1D9E75"
          strokeWidth="3" // stroke-width → strokeWidth
          strokeLinecap="round" // stroke-linecap → strokeLinecap
          strokeLinejoin="round" // stroke-linejoin → strokeLinejoin
          fill="none"
        />
        <circle cx="4" cy="38" r="3" fill="#1D9E75" />
        <circle cx="14" cy="24" r="3" fill="#1D9E75" />
        <circle cx="24" cy="30" r="3" fill="#1D9E75" />
        <circle cx="34" cy="12" r="3" fill="#1D9E75" />
        <circle cx="44" cy="20" r="3" fill="#1D9E75" />
      </svg>
      Line Charts
    </div>
  );
}

export function PieChart() {
  return (
    <div>
      <svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M24 24 L24 4 A20 20 0 0 1 44 24 Z" fill="#D4537E" />
        <path d="M24 24 L44 24 A20 20 0 0 1 10.6 41.4 Z" fill="#378ADD" />
        <path d="M24 24 L10.6 41.4 A20 20 0 1 1 24 4 Z" fill="#1D9E75" />
      </svg>
      Pie Charts
    </div>
  );
}
