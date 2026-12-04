export function Brand() {
  return (
    <span className="wordmark">
      medhansh<span>.</span>
    </span>
  );
}
export function ScholarSeal() {
  return (
    <svg className="seal" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#26394d" />
      <circle
        cx="24"
        cy="24"
        r="19"
        fill="none"
        stroke="#c6b992"
        strokeWidth=".6"
        strokeDasharray="1 2"
      />
      <g fill="none" stroke="#f1dfbd" strokeWidth="1.4" strokeLinejoin="round">
        <path d="M12 21l12-6 12 6zM14 23h20M15 31h18M12 34h24M17 24v6m4-6v6m6-6v6m4-6v6M19 16q0-6 5-6t5 6M24 8v2" />
      </g>
    </svg>
  );
}
export function Rotunda() {
  return (
    <svg
      className="rotunda"
      viewBox="0 0 240 170"
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
    >
      <g strokeWidth=".8">
        <path d="M9 143h226M4 148h232M18 139h205M32 132h171M46 125h141M55 72q6-36 60-41 54 4 62 41M57 70q12-31 59-36 46 7 57 36M64 71q14-32 51-37M80 68q12-24 35-34M101 64q4-21 14-30M128 65q-2-21-13-31M153 68q-12-25-38-34M110 30h11v-5h-11zM115 25v-7M50 76l67-17 68 17-68 4zM59 82h119v7H59zM59 90h119M52 123h134M43 128h151M59 75v7m116-7v7" />
        {[62, 80, 100, 122, 142, 161].map((x) => (
          <g key={x}>
            <path d={`M${x} 90h10v3h-1l1 27h1v3h-12v-3h2l1-27h-2z`} />
            <path d={`M${x + 4} 95v23m3-23v23`} />
          </g>
        ))}
        <path d="M13 116l40-12m-42 14l40-11m-38 15v17m11-22v20m12-24v21m150-31l35 10m-35-7l39 10m-6 1v21m-11-25v22m-13-26v23" />
      </g>
    </svg>
  );
}
