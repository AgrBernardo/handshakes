// Helpers used by the test runner and the playgrounds.
// You don't need to touch this — your logic goes in /solutions.

export const NOT_IMPLEMENTED = "Not implemented";

/** Simple deep equality (arrays, objects, primitives). */
export function isEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => Object.prototype.hasOwnProperty.call(b, k) && isEqual(a[k], b[k]));
}

/** Formats any value for display. */
export function format(value) {
  if (value === undefined) return "undefined";
  if (typeof value === "function") return "[Function]";
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

/**
 * Runs one test case.
 * A case is: { name, args, expected } or { name, run: async (fn) => value, expected }
 */
export async function runCase(fn, testCase) {
  try {
    const received = testCase.run ? await testCase.run(fn) : await fn(...testCase.args);
    return { ok: isEqual(received, testCase.expected), received };
  } catch (e) {
    return { ok: false, error: e?.message ?? String(e) };
  }
}

/** Runs all cases sequentially (some tests temporarily swap globals). */
export async function runAll(fn, cases) {
  const results = [];
  for (const testCase of cases) {
    results.push(await runCase(fn, testCase));
  }
  return results;
}

/** Runs something without breaking the page: returns { value } or { error }. */
export function attempt(fn) {
  try {
    return { value: fn() };
  } catch (e) {
    return { error: e?.message ?? String(e) };
  }
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
