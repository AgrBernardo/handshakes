"use client";

import Link from "next/link";
import { getHandshake } from "@/data/handshakes";
import TestRunner from "./TestRunner";

/**
 * Shared structure of every handshake page:
 * challenge summary → what to implement → playground (children) → tests.
 */
export default function HandshakeLayout({ slug, children }) {
  const h = getHandshake(slug);

  return (
    <main className="container">
      <Link href="/" className="back">
        ← All handshakes
      </Link>

      <header className="page-header">
        <div className="tags">
          <span className="tag">{h.category}</span>
          <span className={`tag diff-${h.difficulty.toLowerCase()}`}>{h.difficulty}</span>
        </div>
        <h1>{h.title}</h1>
      </header>

      <section className="card">
        <h2>The challenge</h2>
        {h.summary.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <div className="evaluates">
          <strong>What it evaluates:</strong>
          {h.evaluates.map((e) => (
            <span key={e} className="chip">
              {e}
            </span>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Your part</h2>
        <p>
          Open <code>{h.file}</code> and implement:
        </p>
        <pre>{h.signature}</pre>
        <p className="muted">
          The comment at the top of the file describes exactly what it receives and what it must
          return.
        </p>
        <details>
          <summary>Hints (open only if you get stuck)</summary>
          <ul>
            {h.hints.map((hint) => (
              <li key={hint}>{hint}</li>
            ))}
          </ul>
        </details>
      </section>

      {children && (
        <section className="card">
          <h2>Playground</h2>
          {children}
        </section>
      )}

      <TestRunner fn={h.fn} cases={h.cases} />
    </main>
  );
}
