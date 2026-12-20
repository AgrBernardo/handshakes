"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import { fetchUsers } from "@/solutions/fetch-api";

export default function Page() {
  // The three classic states of a request
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("");

  async function load() {
    setLoading(true);
    setError(null);
    try {
      setUsers(await fetchUsers());
    } catch (e) {
      setError(e.message);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }

  const visible = Array.isArray(users)
    ? users.filter((u) => String(u.name ?? "").toLowerCase().includes(filter.toLowerCase()))
    : [];

  return (
    <HandshakeLayout slug="fetch-api">
      <div className="row">
        <input placeholder="Filter by name..." value={filter} onChange={(e) => setFilter(e.target.value)} />
        <button onClick={load} disabled={loading}>
          {loading ? "Loading..." : "Load users"}
        </button>
      </div>

      {error && (
        <div className="result error">
          <span>Error:</span> {error}
        </div>
      )}

      <ul className="simple-list">
        {visible.map((u) => (
          <li key={u.id}>
            <div style={{ flex: 1 }}>
              <strong>{u.name}</strong>
              <div className="muted">{u.email}</div>
            </div>
            <span className="chip">{u.city}</span>
          </li>
        ))}
      </ul>
      <p className="muted">
        Data from{" "}
        <a href="https://jsonplaceholder.typicode.com" target="_blank" rel="noreferrer">
          JSONPlaceholder
        </a>
        .
      </p>
    </HandshakeLayout>
  );
}
