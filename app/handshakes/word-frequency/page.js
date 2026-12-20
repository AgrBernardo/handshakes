"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { countWords } from "@/solutions/word-frequency";

export default function Page() {
  const [text, setText] = useState(
    "How much wood would a woodchuck chuck if a woodchuck could chuck wood?"
  );
  const result = attempt(() => countWords(text));
  const ranking = result.value ? Object.entries(result.value).sort((a, b) => b[1] - a[1]) : [];
  const max = ranking[0]?.[1] ?? 1;

  return (
    <HandshakeLayout slug="word-frequency">
      <label htmlFor="text">Text</label>
      <textarea id="text" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
      {result.error ? (
        <Result result={result} />
      ) : (
        <ul className="simple-list">
          {ranking.map(([word, count]) => (
            <li key={word}>
              <span style={{ width: 110 }}>{word}</span>
              <span
                style={{
                  height: 10,
                  width: `${(count / max) * 60}%`,
                  background: "var(--accent)",
                  borderRadius: 4,
                }}
              />
              <strong>{count}</strong>
            </li>
          ))}
        </ul>
      )}
    </HandshakeLayout>
  );
}
