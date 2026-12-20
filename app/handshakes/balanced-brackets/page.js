"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { isBalanced } from "@/solutions/balanced-brackets";

export default function Page() {
  const [text, setText] = useState("function sum(a, b) { return [a, b].reduce((x, y) => x + y); }");

  return (
    <HandshakeLayout slug="balanced-brackets">
      <label htmlFor="text">Text / code</label>
      <input id="text" value={text} onChange={(e) => setText(e.target.value)} />
      <Result result={attempt(() => isBalanced(text))} label="Is it balanced?" />
    </HandshakeLayout>
  );
}
