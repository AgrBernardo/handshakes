"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CATEGORIES, HANDSHAKES } from "@/data/handshakes";
import { runAll } from "@/lib/testing";

export default function Home() {
  // slug -> number of passing tests
  const [progress, setProgress] = useState({});

  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const h of HANDSHAKES) {
        const results = await runAll(h.fn, h.cases);
        if (cancelled) return;
        const passed = results.filter((r) => r.ok).length;
        setProgress((p) => ({ ...p, [h.slug]: passed }));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const completed = HANDSHAKES.filter((h) => progress[h.slug] === h.cases.length).length;

  return (
    <main className="container">
      <header className="hero">
        <h1>🤝 Handshakes</h1>
        <p>
          The most requested technical challenges in software development interviews. Each page
          explains the challenge and comes with a ready-made UI and automated tests — the logic is
          up to you, in the files inside the <code>solutions/</code> folder.
        </p>
        <div className="progress">
          <div className="progress-fill" style={{ width: `${(completed / HANDSHAKES.length) * 100}%` }} />
        </div>
        <p className="muted">
          {completed} of {HANDSHAKES.length} handshakes completed
        </p>
      </header>

      {CATEGORIES.map((category) => (
        <section key={category}>
          <h2 className="category-title">{category}</h2>
          <div className="grid">
            {HANDSHAKES.filter((h) => h.category === category).map((h) => {
              const passed = progress[h.slug];
              const done = passed === h.cases.length;
              return (
                <Link key={h.slug} href={`/handshakes/${h.slug}`} className={`tile ${done ? "complete" : ""}`}>
                  <div className="tile-header">
                    <h3>{h.title}</h3>
                    <span className={`tag diff-${h.difficulty.toLowerCase()}`}>{h.difficulty}</span>
                  </div>
                  <p>{h.summary[0]}</p>
                  <span className="tile-status">
                    {passed === undefined ? "checking..." : done ? "✓ completed" : `${passed}/${h.cases.length} tests`}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      <footer className="footer">
        See credits and references in <code>README.md</code>.
      </footer>
    </main>
  );
}
