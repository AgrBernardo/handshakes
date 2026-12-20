"use client";

import { useCallback, useEffect, useState } from "react";
import { format, NOT_IMPLEMENTED, runAll } from "@/lib/testing";

export default function TestRunner({ fn, cases }) {
  const [results, setResults] = useState(null);
  const [running, setRunning] = useState(false);

  const run = useCallback(async () => {
    setRunning(true);
    setResults(await runAll(fn, cases));
    setRunning(false);
  }, [fn, cases]);

  // Runs when the page opens and again every time you save your solution (Fast Refresh)
  useEffect(() => {
    run();
  }, [run]);

  const passed = results?.filter((r) => r.ok).length ?? 0;
  const notImplemented = results?.every((r) => r.error === NOT_IMPLEMENTED);

  return (
    <section className="card">
      <div className="tests-header">
        <h2>Tests</h2>
        {results && (
          <span className={`score ${passed === cases.length ? "ok" : ""}`}>
            {passed}/{cases.length} passing
          </span>
        )}
        <button onClick={run} disabled={running}>
          {running ? "Running..." : "Run again"}
        </button>
      </div>

      {notImplemented && (
        <p className="notice">
          The function still throws <code>&quot;{NOT_IMPLEMENTED}&quot;</code>. Implement it and save
          the file — the tests run again automatically.
        </p>
      )}

      <ul className="tests">
        {cases.map((testCase, i) => {
          const r = results?.[i];
          return (
            <li key={testCase.name} className={r ? (r.ok ? "passed" : "failed") : ""}>
              <span className="icon">{!r ? "…" : r.ok ? "✓" : "✗"}</span>
              <div>
                <div>{testCase.name}</div>
                {r && !r.ok && (
                  <div className="case-detail">
                    <div>
                      expected: <code>{format(testCase.expected)}</code>
                    </div>
                    {r.error ? (
                      <div>
                        error: <code className="error">{r.error}</code>
                      </div>
                    ) : (
                      <div>
                        received: <code className="error">{format(r.received)}</code>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
