"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { binarySearch } from "@/solutions/binary-search";

// 0, 3, 6, 9, ... — 32 sorted numbers
const LIST = Array.from({ length: 32 }, (_, i) => i * 3);

export default function Page() {
  const [target, setTarget] = useState(42);

  // Records every position your function reads to show the search "path"
  const reads = [];
  const spy = new Proxy(LIST, {
    get(obj, prop, receiver) {
      if (typeof prop === "string" && /^\d+$/.test(prop)) reads.push(Number(prop));
      return Reflect.get(obj, prop, receiver);
    },
  });
  const result = attempt(() => binarySearch(spy, target));

  return (
    <HandshakeLayout slug="binary-search">
      <label htmlFor="target">Number to find</label>
      <input id="target" type="number" value={target} onChange={(e) => setTarget(Number(e.target.value))} />
      <div className="pages">
        {LIST.map((n, i) => (
          <span
            key={i}
            className="chip"
            title={`index ${i}`}
            style={
              result.value === i
                ? { background: "var(--ok)", color: "var(--bg)" }
                : reads.includes(i)
                  ? { outline: "2px solid var(--accent)" }
                  : undefined
            }
          >
            {n}
          </span>
        ))}
      </div>
      <Result result={result} label="Index" />
      {!result.error && (
        <p className="muted">
          Positions read, in order: {reads.join(" → ") || "none"} ({reads.length} reads)
        </p>
      )}
    </HandshakeLayout>
  );
}
