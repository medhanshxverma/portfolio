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
        The v0.2 study added GBP and JPY fixings and annual US broad-equity
        returns. A constant 50% forecast scored best on GBP. On 29 annual
        equity targets, historical frequency beat both latent models. All
        three adjusted intervals for the instrument–HMM difference included
        zero on macOS. On Linux the GBP interval favored the instrument over
        the HMM, while the fair coin still beat both. Linux reproduced the
        mathematical result and
        changed the winner in six of 108 synthetic comparisons.
      </p>
      <p>
        In v0.3, the audit traced an infinite training loss to rounding near a
        pure state. Carrying both populations directly recovered the same
        finite loss on macOS and Linux. A frozen 2025 evaluation compared the
        instrument with classical models on 248 Treasury yield directions and
        364 bitcoin price directions. Both adjusted intervals included zero.
      </p>
      <p>
        The v0.4 audit used a QR square-root filter to recover a finite likelihood while preserving exactly impossible outcomes. It compared the probability of every eight-sign sequence.
        On the strong synthetic instrument, increasing the classical model
        from two hidden states to four reduced total variation error from
        0.295 to 0.036. In the separate frozen test of 180 ETH directions, a
        fixed 50% forecast beat every fitted model. The planned daily equity
        source was unavailable.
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
          Read the 27-page working paper
        </a>
        <a href={superpositionSource + "/releases/tag/v0.4.0"}>
          v0.4.0 release and evidence
        </a>
        <a href={superpositionSource + "/blob/v0.4.0/docs/REPLICATION-V04.md"}>Replication guide</a>
        <a href={superpositionSource}>Source repository</a>
      </div>
    </article>
  );
}
