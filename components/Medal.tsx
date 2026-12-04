export function Medal() {
  return (
    <svg className="medal" viewBox="0 0 100 100" aria-hidden="true">
      <g fill="none" stroke="#ab864d" strokeWidth="1.5">
        <path d="M43 90C5 69 6 33 29 14M57 90c38-21 37-57 14-76" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const a = ((126 + i * 17) * Math.PI) / 180,
            x = 50 + 36 * Math.cos(a),
            y = 50 + 39 * Math.sin(a);
          return (
            <g key={i}>
              {[false, true].map((right) => (
                <g
                  key={String(right)}
                  transform={`translate(${right ? 100 - x : x} ${y}) rotate(${right ? 50 - i * 15 : -50 + i * 15})`}
                >
                  <ellipse
                    cx="-4"
                    cy="-2"
                    rx="2"
                    ry="5"
                    transform="rotate(-32)"
                    fill="#c6a670"
                  />
                  <ellipse
                    cx="3"
                    cy="-4"
                    rx="2"
                    ry="5"
                    transform="rotate(25)"
                    fill="#c6a670"
                  />
                </g>
              ))}
            </g>
          );
        })}
      </g>
      <path
        d="M50 23l5 10 11 2-8 8 2 11-10-5-10 5 2-11-8-8 11-2z"
        fill="#ba9056"
      />
      <text
        x="50"
        y="71"
        textAnchor="middle"
        fill="#916b36"
        fontSize="13"
        fontFamily="Georgia"
        fontWeight="bold"
      >
        GOLD
      </text>
    </svg>
  );
}
