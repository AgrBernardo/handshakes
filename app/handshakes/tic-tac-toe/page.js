"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { calculateWinner } from "@/solutions/tic-tac-toe";

const EMPTY = Array(9).fill(null);

export default function Page() {
  const [squares, setSquares] = useState(EMPTY);

  // Derived state: none of this lives in useState, it's all computed from `squares`
  const moves = squares.filter(Boolean).length;
  const nextPlayer = moves % 2 === 0 ? "X" : "O";
  const result = attempt(() => calculateWinner(squares));
  const winner = result.value;
  const draw = !winner && moves === 9;

  function play(i) {
    if (squares[i] || winner || result.error) return;
    const next = [...squares];
    next[i] = nextPlayer;
    setSquares(next);
  }

  let status = `Next player: ${nextPlayer}`;
  if (winner) status = `Winner: ${winner} 🎉`;
  else if (draw) status = "It's a draw!";

  return (
    <HandshakeLayout slug="tic-tac-toe">
      <p>
        <strong>{status}</strong>
      </p>
      <div className="board">
        {squares.map((s, i) => (
          <button key={i} onClick={() => play(i)} className={winner && s === winner ? "winner" : ""}>
            {s}
          </button>
        ))}
      </div>
      <button className="secondary" onClick={() => setSquares(EMPTY)}>
        Restart
      </button>
      <Result result={result.error ? result : null} />
    </HandshakeLayout>
  );
}
