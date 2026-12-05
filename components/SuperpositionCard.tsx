import { url } from "@/lib/site";
import SuperpositionMini from "./SuperpositionMini";
import styles from "./SuperpositionCard.module.css";

export const superpositionDemo =
  "https://medhanshxverma.github.io/superposition/";
export const superpositionSource =
  "https://github.com/medhanshxverma/superposition";
export const quantumListing =
  "https://qlab.sites.tjhsst.edu/projects/detail/135/";

export default function SuperpositionCard() {
  return (
    <section
      className={styles.card}
      aria-label="Superposition computational research project"
    >
      <div>
        <p className={styles.subtitle}>Between two states.</p>
        <h2>
          <a href={superpositionDemo}>
            <svg
              aria-hidden="true"
              width="40"
              height="30"
              viewBox="0 0 64 48"
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
            >
              <path stroke="#C3A9FC" d="M3 31C13 31 16 6 26 6s14 35 35 35" />
              <path stroke="#F1C58C" d="M3 40C18 40 21 15 32 15s15 16 29 5" />
            </svg>
            superposition.
          </a>
        </h2>
        <p>
          Two quantum-inspired channels can fit the same one-day market
          transitions and disagree about what happens two steps later. Explore
          the mathematics and test the forecasts.
        </p>
        <p className={styles.provenance}>
          From the <a href={quantumListing}>TJ Quantum Lab project</a> and its
          5,340 recorded SPY transitions.
        </p>
        <div className={styles.links}>
          <a href={superpositionDemo}>Physics lab</a>
          <a href={url("/research/superposition/")}>Research case study</a>
          <a href={superpositionDemo + "working-paper.pdf"}>Working paper</a>
          <a href={superpositionSource}>GitHub</a>
        </div>
      </div>
      <SuperpositionMini />
    </section>
  );
}
