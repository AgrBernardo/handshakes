"use client";

import { useState } from "react";
import HandshakeLayout from "@/components/HandshakeLayout";
import Result from "@/components/Result";
import { attempt } from "@/lib/testing";
import { validateForm } from "@/solutions/form-validation";

const FIELDS = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "password", label: "Password", type: "password" },
  { name: "confirmPassword", label: "Confirm password", type: "password" },
];

export default function Page() {
  const [data, setData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  // Only shows a field's error after the user leaves it (or tries to submit)
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const result = attempt(() => validateForm(data));
  const errors = result.value ?? {};

  function submit(e) {
    e.preventDefault();
    setTouched(Object.fromEntries(FIELDS.map((f) => [f.name, true])));
    setSubmitted(!result.error && Object.keys(errors).length === 0);
  }

  return (
    <HandshakeLayout slug="form-validation">
      <form onSubmit={submit} noValidate>
        {FIELDS.map((f) => {
          const showError = touched[f.name] && errors[f.name];
          return (
            <div key={f.name} className="field">
              <label htmlFor={f.name}>{f.label}</label>
              <input
                id={f.name}
                type={f.type}
                className={showError ? "invalid" : ""}
                value={data[f.name]}
                onChange={(e) => {
                  setData({ ...data, [f.name]: e.target.value });
                  setSubmitted(false);
                }}
                onBlur={() => setTouched({ ...touched, [f.name]: true })}
              />
              {showError && <div className="field-error">{errors[f.name]}</div>}
            </div>
          );
        })}
        <button type="submit">Sign up</button>
      </form>
      <Result result={result.error ? result : null} />
      {submitted && <div className="result">✓ Valid sign-up!</div>}
    </HandshakeLayout>
  );
}
