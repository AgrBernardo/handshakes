"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { twoSum } from "@/solutions/two-sum";

export default function Page() {
  const [list, setList] = useState("2, 7, 11, 15");
  const [target, setTarget] = useState(9);

  const nums = list
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number);
  const result = attempt(() => twoSum(nums, target));
  const pair = Array.isArray(result.value) ? result.value : [];

  return (
    <HandshakeLayout slug="two-sum">
      <div className="row">
        <div>
          <label htmlFor="list">Numbers (comma separated)</label>
          <input id="list" value={list} onChange={(e) => setList(e.target.value)} />
        </div>
        <div>
          <label htmlFor="target">Target</label>
          <input id="target" type="number" value={target} onChange={(e) => setTarget(Number(e.target.value))} />
        </div>
      </div>
      <div className="pages">
        {nums.map((n, i) => (
          <span key={i} className="chip" style={pair.includes(i) ? { outline: "2px solid var(--ok)" } : undefined}>
            [{i}] {n}
          </span>
        ))}
      </div>
      <Result result={result} label="Indices" />
    </HandshakeLayout>
  );
}
