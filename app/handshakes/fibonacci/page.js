"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { fibonacci } from "@/solutions/fibonacci";

export default function Page() {
  const [n, setN] = useState(10);
  const [result, setResult] = useState(null);
  const [elapsed, setElapsed] = useState(null);

  // Only computes on click: a naive version with a large n would freeze the page on every keystroke
  function compute() {
    const start = performance.now();
    setResult(attempt(() => fibonacci(n)));
    setElapsed(performance.now() - start);
  }

  return (
    <HandshakeLayout slug="fibonacci">
      <div className="row">
        <div>
          <label htmlFor="n">n (up to 78 fits in a number precisely)</label>
          <input id="n" type="number" min="0" max="78" value={n} onChange={(e) => setN(Number(e.target.value))} />
        </div>
        <button onClick={compute}>Compute</button>
      </div>
      <Result result={result} label={`fibonacci(${n})`} />
      {elapsed !== null && <p className="muted">Time: {elapsed.toFixed(2)} ms</p>}
    </HandshakeLayout>
  );
}
