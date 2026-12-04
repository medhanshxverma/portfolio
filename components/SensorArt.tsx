export function SensorArt() {
  return (
    <svg className="researchGraphic" viewBox="0 0 200 145" aria-hidden="true">
      <g
        transform="translate(97 80) rotate(20) skewX(-16)"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.35"
      >
        <rect
          x="-47"
          y="-35"
          width="94"
          height="70"
          rx="7"
          fill="var(--paper)"
        />
        <rect x="-42" y="-31" width="84" height="62" rx="5" strokeWidth=".6" />
        {[
          [-38, -25],
          [38, -25],
          [-38, 25],
          [38, 25],
        ].map(([x, y]) => (
          <circle key={x + "," + y} cx={x} cy={y} r="2.5" />
        ))}
        <rect x="-21" y="-18" width="40" height="35" rx="4" />
        <circle cx="-1" cy="-3" r="16" fill="var(--paper)" />
        <circle cx="-1" cy="-5" r="13" fill="var(--chip)" />
        <circle cx="-1" cy="-5" r="9" />
        <circle cx="-1" cy="-5" r="5" />
        <circle cx="-4" cy="-8" r="2" fill="var(--paper)" />
        {[-24, -18, -12, -6, 0, 6, 12, 18, 24].map((n) => (
          <path key={n} d={`M${n} 35v7m0-77v-7`} />
        ))}
        <g strokeWidth=".8">
          <path d="M20-9h8v-8h9M20 0h16M20 8h5l7 7h7M-21 10h-8v10h-8M-21 2h-17M-21-7h-7l-7-7h-5" />
        </g>
        <path
          d="M47 9h13l11 11h28M47-4h18l10-10h11M-47-3h-20l-8-9h-26"
          strokeDasharray="2 3"
        />
      </g>
    </svg>
  );
}
