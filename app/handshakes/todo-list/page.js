"use client";

import { useRef, useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { todoReducer } from "@/solutions/todo-list";

export default function Page() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [error, setError] = useState(null);
  const nextId = useRef(1);

  // Same as useReducer's dispatch, but without crashing the page if the reducer throws
  function dispatch(action) {
    const r = attempt(() => todoReducer(tasks, action));
    if (r.error) {
      setError(r);
    } else {
      setError(null);
      setTasks(r.value);
    }
  }

  function add(e) {
    e.preventDefault();
    dispatch({ type: "add", id: nextId.current++, text });
    setText("");
  }

  const pending = Array.isArray(tasks) ? tasks.filter((t) => !t.completed).length : 0;

  return (
    <HandshakeLayout slug="todo-list">
      <form className="row" onSubmit={add}>
        <input placeholder="New task..." value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">Add</button>
      </form>

      <Result result={error} />

      <ul className="simple-list">
        {Array.isArray(tasks) &&
          tasks.map((t) => (
            <li key={t.id}>
              <input
                type="checkbox"
                style={{ width: "auto" }}
                checked={!!t.completed}
                onChange={() => dispatch({ type: "toggle", id: t.id })}
              />
              <span style={{ flex: 1 }} className={t.completed ? "strike" : ""}>
                {t.text}
              </span>
              <button className="secondary" onClick={() => dispatch({ type: "remove", id: t.id })}>
                Remove
              </button>
            </li>
          ))}
      </ul>

      <div className="row" style={{ marginTop: "1rem", alignItems: "center" }}>
        <span className="muted">{pending} pending</span>
        <button className="secondary" onClick={() => dispatch({ type: "clear_completed" })}>
          Clear completed
        </button>
      </div>

      <details style={{ marginTop: "1rem" }}>
        <summary>See current state</summary>
        <pre>{JSON.stringify(tasks, null, 2)}</pre>
      </details>
    </HandshakeLayout>
  );
}
