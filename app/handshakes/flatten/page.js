"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { flatten } from "@/solutions/flatten";

export default function Page() {
  const [json, setJson] = useState('[1, [2, [3, [4, "five"]]], [[6]]]');

  const result = attempt(() => {
    let list;
    try {
      list = JSON.parse(json);
    } catch {
      throw new Error("Invalid JSON");
    }
    if (!Array.isArray(list)) throw new Error("The input must be an array");
    return flatten(list);
  });

  return (
    <HandshakeLayout slug="flatten">
      <label htmlFor="json">Array (as JSON)</label>
      <input id="json" value={json} onChange={(e) => setJson(e.target.value)} />
      <Result result={result} />
    </HandshakeLayout>
  );
}
