import styles from "./OrderFlowCard.module.css";

const demo = "https://medhanshxverma.github.io/orderflow/";
const source = "https://github.com/medhanshxverma/orderflow";

export default function OrderFlowCard() {
  return (
    <section className={styles.card} aria-label="OrderFlow electronic markets laboratory">
      <div className={styles.copy}>
        <span className={styles.kicker}>Electronic markets</span>
        <h2><a href={demo}>orderflow.</a></h2>
        <p>Place a simulated order in a C++20 exchange. Follow the queue from arrival to execution in WebAssembly.</p>
        <small>1,000,000 randomized commands · zero oracle discrepancies</small>
        <div className={styles.links}>
          <a href={demo}>Enter the exchange</a>
          <a href={source}>Source</a>
          <a href={source + "/blob/main/docs/CASE_STUDY.md"}>Case study</a>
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
