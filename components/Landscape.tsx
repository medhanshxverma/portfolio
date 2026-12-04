"use client";
import { useEffect, useState } from "react";
import { MapPin, Clock3 } from "lucide-react";
import { localTime } from "@/lib/site";
function ridge(layer: number) {
  const floor = [162, 176, 186, 198, 213][layer],
    amplitude = 13 + layer * 2;
  return (
    Array.from({ length: 161 }, (_, i) => {
      const x = i * 3,
        y =
          floor +
          amplitude * Math.sin(i / (17 - layer) + layer * 1.8) +
          9 * Math.sin(i / 8.2 + layer) +
          4 * Math.cos(i / 4.9) +
          1.6 * Math.sin(i * 1.75 + layer);
      return (i ? "L" : "M") + x + " " + y.toFixed(1);
    }).join(" ") + " L480 260H0Z"
  );
}
export function Landscape() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const sync = () => setNow(new Date());
    const t = setTimeout(sync, 0);
    const id = setInterval(sync, 15000);
    return () => {
      clearTimeout(t);
      clearInterval(id);
    };
  }, []);
  const time = now ? localTime(now) : null;
  const night = !!time?.night;
  return (
    <div className={"ridgeScene " + (night ? "night" : "day")}>
      <svg
        aria-hidden="true"
        viewBox="0 0 480 260"
        preserveAspectRatio="xMidYMax slice"
      >
        <defs>
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor={night ? "#233a55" : "#36516b"} />
            <stop offset=".65" stopColor={night ? "#54687c" : "#ad9b94"} />
            <stop offset="1" stopColor={night ? "#aa9a90" : "#e7ba96"} />
          </linearGradient>
        </defs>
        <rect width="480" height="260" fill="url(#sky)" />
        {night &&
          Array.from({ length: 36 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 67 + 21) % 478}
              cy={(i * 41 + 9) % 140}
              r={i % 4 === 0 ? 1.1 : 0.6}
              fill="#e9e4c8"
            />
          ))}
        <circle cx="337" cy="75" r="21" fill={night ? "#ebdcb0" : "#f4c282"} />
        {night && <circle cx="347" cy="67" r="20" fill="#354a62" />}
        {["#85869b", "#6c7e91", "#536d81", "#385468", "#263e50"].map(
          (fill, i) => (
            <path key={fill} fill={fill} d={ridge(i)} />
          ),
        )}
        <g fill="#233848">
          {Array.from({ length: 32 }, (_, i) => {
            const x = (i * 73) % 480,
              y = 219 + 11 * Math.sin(x / 63),
              h = 7 + ((i * 7) % 24);
            return (
              <path
                key={i}
                d={`M${x} ${y - h}l${h * 0.25} ${h * 0.6}h-${h * 0.11}l${h * 0.24} ${h * 0.4}h-${h * 0.75}l${h * 0.23} -${h * 0.4}h-${h * 0.1}z`}
              />
            );
          })}
        </g>
      </svg>
      <div className="scenicCopy">
        <div className="eyebrow">
          <MapPin />
          Charlottesville, VA
        </div>
        <h3>Blue Ridge</h3>
      </div>
      <div
        className="ridgeTime"
        title="Time-based illustration in America/New_York"
      >
        <Clock3 />
        {time?.label || "Eastern time"}
        <span>Local time</span>
      </div>
    </div>
  );
}
