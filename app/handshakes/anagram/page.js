"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { isAnagram } from "@/solutions/anagram";

export default function Page() {
  const [a, setA] = useState("dormitory");
  const [b, setB] = useState("dirty room");

  return (
    <HandshakeLayout slug="anagram">
      <div className="row">
        <div>
          <label htmlFor="a">Word A</label>
          <input id="a" value={a} onChange={(e) => setA(e.target.value)} />
        </div>
        <div>
          <label htmlFor="b">Word B</label>
          <input id="b" value={b} onChange={(e) => setB(e.target.value)} />
        </div>
      </div>
      <Result result={attempt(() => isAnagram(a, b))} label="Are they anagrams?" />
    </HandshakeLayout>
  );
}
