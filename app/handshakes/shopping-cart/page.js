"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { calculateCart } from "@/solutions/shopping-cart";

const PRODUCTS = [
  { name: "Dev T-shirt", price: 59.9 },
  { name: "Mug", price: 34.5 },
  { name: "Sticker", price: 5.55 },
  { name: "Mechanical keyboard", price: 289.99 },
];

const usd = (v) => (typeof v === "number" ? v.toLocaleString("en-US", { style: "currency", currency: "USD" }) : "—");

export default function Page() {
  const [quantities, setQuantities] = useState({ "Dev T-shirt": 1, Sticker: 3 });
  const [coupon, setCoupon] = useState("");

  const items = PRODUCTS.filter((p) => quantities[p.name] > 0).map((p) => ({
    ...p,
    quantity: quantities[p.name],
  }));
  const result = attempt(() => calculateCart(items, coupon));
  const r = result.value;

  function change(name, delta) {
    setQuantities((q) => ({ ...q, [name]: Math.max(0, (q[name] ?? 0) + delta) }));
  }

  return (
    <HandshakeLayout slug="shopping-cart">
      {PRODUCTS.map((p) => (
        <div key={p.name} className="product">
          <span className="name">{p.name}</span>
          <span className="muted">{usd(p.price)}</span>
          <button className="secondary" onClick={() => change(p.name, -1)}>
            −
          </button>
          <strong style={{ width: 24, textAlign: "center" }}>{quantities[p.name] ?? 0}</strong>
          <button className="secondary" onClick={() => change(p.name, 1)}>
            +
          </button>
        </div>
      ))}

      <div className="field" style={{ marginTop: "1rem" }}>
        <label htmlFor="coupon">Coupon (try TENOFF or MINUS20)</label>
        <input id="coupon" value={coupon} onChange={(e) => setCoupon(e.target.value)} />
      </div>

      {result.error ? (
        <Result result={result} />
      ) : (
        <div className="metrics">
          <div className="metric">
            <span className="muted">Subtotal</span>
            <strong>{usd(r?.subtotal)}</strong>
          </div>
          <div className="metric">
            <span className="muted">Discount</span>
            <strong>{usd(r?.discount)}</strong>
          </div>
          <div className="metric">
            <span className="muted">Total</span>
            <strong>{usd(r?.total)}</strong>
          </div>
        </div>
      )}
    </HandshakeLayout>
  );
}
