/**
 * DEBOUNCE
 *
 * Receives:
 *   fn   (function) — the original function
 *   wait (number)   — time in milliseconds
 *
 * Must return:
 *   function — a new function that, when called several times in a row,
 *   runs `fn` only ONCE, `wait` ms after the LAST call,
 *   passing along the arguments of that last call.
 *
 * Example:
 *   const log = debounce((x) => console.log(x), 300);
 *   log(1); log(2); log(3);
 *   // ...300ms after the last call: prints 3 (a single time)
 *
 * Hint: a closure holding the setTimeout id + clearTimeout.
 * Real-world use: search-as-you-type, window resize, autosave.
 */
export function debounce(fn, wait) {
  // TODO: implement here
  throw new Error("Not implemented");
}
