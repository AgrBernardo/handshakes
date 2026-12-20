"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { isPalindrome } from "@/solutions/palindrome";

export default function Page() {
  const [text, setText] = useState("A man, a plan, a canal: Panama");

  return (
    <HandshakeLayout slug="palindrome">
      <label htmlFor="text">Text</label>
      <input id="text" value={text} onChange={(e) => setText(e.target.value)} />
      <Result result={attempt(() => isPalindrome(text))} label="Is it a palindrome?" />
    </HandshakeLayout>
  );
}
