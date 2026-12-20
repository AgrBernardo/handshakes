"use client";

import { useMemo, useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { debounce } from "@/solutions/debounce";

const TECHNOLOGIES = [
  "Angular", "Astro", "Bun", "CSS", "Deno", "Docker", "Express", "Git", "GraphQL",
  "HTML", "JavaScript", "Jest", "Next.js", "Node.js", "PostgreSQL", "Prisma", "React",
  "Redux", "Remix", "Svelte", "Tailwind", "TypeScript", "Vite", "Vitest", "Vue",
];

export default function Page() {
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const [keystrokes, setKeystrokes] = useState(0);
  const [searches, setSearches] = useState(0);

  // Simulates a request: in a real app this would be a fetch to the API
  const debouncedSearch = useMemo(
    () =>
      attempt(() =>
        debounce((term) => {
          setQuery(term);
          setSearches((n) => n + 1);
        }, 400)
      ),
    []
  );

  function onType(e) {
    setText(e.target.value);
    setKeystrokes((n) => n + 1);
    if (typeof debouncedSearch.value === "function") debouncedSearch.value(e.target.value);
  }

  const filtered = TECHNOLOGIES.filter((t) => t.toLowerCase().includes(query.toLowerCase()));

  return (
    <HandshakeLayout slug="debounce">
      <label htmlFor="search">Search a technology (400ms debounce)</label>
      <input id="search" value={text} onChange={onType} placeholder="Type fast..." />
      <Result result={debouncedSearch.error ? debouncedSearch : null} />

      <div className="metrics">
        <div className="metric">
          <span className="muted">Keystrokes</span>
          <strong>{keystrokes}</strong>
        </div>
        <div className="metric">
          <span className="muted">&quot;Requests&quot; fired</span>
          <strong>{searches}</strong>
        </div>
      </div>

      <div className="pages">
        {filtered.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
    </HandshakeLayout>
  );
}
