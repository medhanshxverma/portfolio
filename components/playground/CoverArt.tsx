type Mode = "Vision" | "Systems" | "Algorithms";
export default function CoverArt({ mode }: { mode: Mode }) {
  return (
    <svg
      viewBox="0 0 62 46"
      className={"coverArt art" + mode}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {mode === "Vision" ? (
        <>
          <path strokeDasharray="2 3" d="M3 37Q15 27 26 32T54 27" />
          <g strokeWidth="1.2">
            <path d="M21 13V7h7m9 0h7v6M21 30v6h7m9 0h7v-6" />
          </g>
          <circle cx="34" cy="14" r="2.7" fill="currentColor" />
          <path
            strokeWidth="2.5"
            d="m31 19-4 5-5 1m10-6 3 6 7-1m-10-5-3 9 6 3 4 6m-9-10-5 7-8 1"
          />
          <circle cx="46" cy="35" r="2.4" />
        </>
      ) : mode === "Systems" ? (
        <>
          <rect x="4" y="17" width="16" height="15" rx="2" />
          <path
            d="M8 21h8m-8 4h8M20 24h6q4 0 4-4v-6q0-4 4-4h5M24 24h3q3 0 3 5v5q0 3 4 3h5"
            strokeDasharray="2 2"
          />
          <rect x="39" y="4" width="16" height="12" rx="2" />
          <path d="m44 7 6 6m0-6-6 6" />
          <rect x="39" y="30" width="16" height="12" rx="2" />
          <path d="m43 35 3 3 5-5" />
        </>
      ) : (
        <>
          <path d="m6 29 17-20 15 23 16-19M6 29l32 3M23 9l31 4" />
          <path strokeWidth="3" d="m6 29 32 3 16-19" />
          {[
            [6, 29],
            [23, 9],
            [38, 32],
            [54, 13],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="4.1" fill="var(--paper)" />
          ))}
        </>
      )}
    </svg>
  );
}
