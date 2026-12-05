import { url } from "@/lib/site";
import {
  quantumListing,
  superpositionDemo,
  superpositionSource,
} from "./SuperpositionCard";
import SuperpositionMini from "./SuperpositionMini";

export default function SuperpositionCaseStudy() {
  return (
    <article className="sheet">
      <a href={url("/research/")}>Research</a>
      <h1>Superposition</h1>
      <p>Between two states.</p>
      <h2>What can one day of transitions tell us?</h2>
      <p>
        At TJ Quantum Lab, I developed{" "}
        <a href={quantumListing}>
          Quantum Two-Level Oscillation Model of Bull–Bear Market Regimes
        </a>
        . My original Colab notebook recorded 5,341 SPY daily return directions.
        A grid search fitted a two-level model to the counts of consecutive up
        and down days.
      </p>
      <h2>One fit, different trajectories</h2>
      <p>
        The follow-up mathematical audit found an exact analytical fit to all
        four transition probabilities. The strength of dephasing drops out of
        that fit. Starting from Bull, three equally fitted channels give 13.36%,
        28.07% and 55.37% Bull population after two unmeasured steps. Measuring
        after each step recovers the classical Markov result.
      </p>
      <SuperpositionMini />
      <h2>Testing the forecasting question</h2>
      <p>
        On 460 held-out USD-per-EUR fixing directions, the partially observed
        model scored 0.694225 in mean log loss and the classical hidden Markov
        model scored 0.693857. Lower is better. The paired uncertainty interval
        includes zero. The historical comparison leaves the forecasting
        advantage unresolved.
      </p>
      <p>
        I developed the original school project and research question. The
        subsequent audit, software, experiments and working paper used
        AI-assisted development. QuTiP and Qiskit supplied independent numerical
        checks.
      </p>
      <div className="linkRow">
        <a href={superpositionDemo + "#split"}>Run the Split Experiment</a>
        <a href={superpositionDemo + "working-paper.pdf"}>
          Read the working paper
        </a>
        <a href={superpositionSource + "/releases/tag/v0.1.0"}>
          Verified release
        </a>
      </div>
    </article>
  );
}
