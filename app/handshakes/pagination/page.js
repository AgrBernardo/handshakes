"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { paginate } from "@/solutions/pagination";

const USERS = Array.from({ length: 47 }, (_, i) => ({
  id: i + 1,
  name: `User ${String(i + 1).padStart(2, "0")}`,
}));

export default function Page() {
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);

  const result = attempt(() => paginate(USERS, page, perPage));
  const p = result.value;

  return (
    <HandshakeLayout slug="pagination">
      <div className="row">
        <div>
          <label htmlFor="per-page">Items per page</label>
          <select
            id="per-page"
            value={perPage}
            onChange={(e) => {
              setPerPage(Number(e.target.value));
              setPage(1);
            }}
          >
            {[5, 10, 20, 50].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      {result.error ? (
        <Result result={result} />
      ) : (
        <>
          <ul className="simple-list">
            {p.items.map((u) => (
              <li key={u.id}>{u.name}</li>
            ))}
          </ul>
          <p className="muted">
            Page {p.currentPage} of {p.totalPages} · {p.totalItems} items
          </p>
          <div className="pages">
            <button className="secondary" disabled={!p.hasPrevious} onClick={() => setPage(p.currentPage - 1)}>
              ← Previous
            </button>
            {Array.from({ length: p.totalPages }, (_, i) => i + 1).map((n) => (
              <button key={n} className={n === p.currentPage ? "" : "secondary"} onClick={() => setPage(n)}>
                {n}
              </button>
            ))}
            <button className="secondary" disabled={!p.hasNext} onClick={() => setPage(p.currentPage + 1)}>
              Next →
            </button>
          </div>
        </>
      )}
    </HandshakeLayout>
  );
}
