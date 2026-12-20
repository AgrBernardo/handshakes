"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { fizzBuzz } from "@/solutions/fizzbuzz";

export default function Page() {
  const [n, setN] = useState(15);
  const result = attempt(() => fizzBuzz(n));

  return (
    <HandshakeLayout slug="fizzbuzz">
      <label htmlFor="n">n</label>
      <input id="n" type="number" min="0" max="100" value={n} onChange={(e) => setN(Number(e.target.value))} />
      {result.error ? (
        <Result result={result} />
      ) : (
        <div className="pages">
          {result.value.map((v, i) => (
            <span key={i} className="chip">
              {v}
            </span>
          ))}
        </div>
      )}
    </HandshakeLayout>
  );
}
