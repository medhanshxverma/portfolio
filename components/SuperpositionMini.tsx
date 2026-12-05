"use client";

import { useState } from "react";
import styles from "./SuperpositionCard.module.css";

export default function SuperpositionMini() {
  const [open, setOpen] = useState(false);
  return open ? (
    <iframe
      className={styles.mini}
      title="Interactive two-step Bloch sphere"
      src="https://medhanshxverma.github.io/superposition/mini.html"
      referrerPolicy="no-referrer"
    />
  ) : (
    <button
      type="button"
      className={styles.preview}
      onClick={() => setOpen(true)}
    >
      <span>Two-step Bull population</span>
      <strong>28.07%</strong>
      <span>Recorded at γ = 0.35</span>
      <b>Open the Bloch miniature</b>
    </button>
  );
}
