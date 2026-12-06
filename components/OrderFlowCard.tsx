import { url } from "@/lib/site";
import styles from "./OrderFlowCard.module.css";

const demo = "https://medhanshxverma.github.io/orderflow/";
const source = "https://github.com/medhanshxverma/orderflow";

export default function OrderFlowCard() {
  return (
    <section className={styles.card} aria-label="OrderFlow electronic markets laboratory">
      <div className={styles.copy}>
        <span className={styles.kicker}>Market Dynamics Edition · V.03</span>
        <h2><a href={demo}><svg aria-hidden="true" viewBox="0 0 60 48" width="46" height="38"><g fill="none" stroke="#A5C6FC" strokeWidth="1.75"><circle cx="29" cy="24" r="16"/><ellipse cx="29" cy="24" rx="27" ry="7" transform="rotate(-37 29 24)"/></g><circle cx="49" cy="9" r="3" fill="#E7AD86"/></svg>orderflow.</a></h2>
        <p>Trace an order through a simulated market. Independent participants trade across three venues powered by a C++20 matching engine in WebAssembly.</p>
        <small>1,000,000 randomized commands · zero oracle discrepancies</small>
        <div className={styles.links}>
          <a href={demo}>Explore Market Theatre</a>
          <a href={source}>Source</a>
          <a href={url("/projects/orderflow/")}>Case study</a>
        </div>
      </div>
      <iframe
        className={styles.floor}
        src={demo + "mini.html"}
        title="OrderFlow miniature matching engine"
        loading="lazy"
        referrerPolicy="no-referrer"
      />
    </section>
  );
}
