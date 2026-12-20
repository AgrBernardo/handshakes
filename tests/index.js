// Test cases for each handshake.
// No need to edit this file — implement the functions in /solutions
// and watch the tests pass on each challenge's page.

import { sleep, NOT_IMPLEMENTED } from "@/lib/testing";

const FIZZBUZZ_15 = [
  "1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8",
  "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz",
];

export const fizzbuzz = [
  { name: "fizzBuzz(1)", args: [1], expected: ["1"] },
  { name: "fizzBuzz(5)", args: [5], expected: ["1", "2", "Fizz", "4", "Buzz"] },
  { name: "fizzBuzz(15)", args: [15], expected: FIZZBUZZ_15 },
  { name: "fizzBuzz(0)", args: [0], expected: [] },
];

export const palindrome = [
  { name: '"racecar"', args: ["racecar"], expected: true },
  { name: '"Racecar" (uppercase)', args: ["Racecar"], expected: true },
  { name: '"A man, a plan, a canal: Panama"', args: ["A man, a plan, a canal: Panama"], expected: true },
  { name: '"Was it a car or a cat I saw?"', args: ["Was it a car or a cat I saw?"], expected: true },
  { name: '"Ésope reste ici et se repose" (accents)', args: ["Ésope reste ici et se repose"], expected: true },
  { name: '"react"', args: ["react"], expected: false },
  { name: '"" (empty)', args: [""], expected: true },
];

export const anagram = [
  { name: '"listen" / "silent"', args: ["listen", "silent"], expected: true },
  { name: '"Listen" / "Silent" (case)', args: ["Listen", "Silent"], expected: true },
  { name: '"dormitory" / "dirty room"', args: ["dormitory", "dirty room"], expected: true },
  { name: '"abc" / "abd"', args: ["abc", "abd"], expected: false },
  { name: '"aab" / "abb" (same letters, different counts)', args: ["aab", "abb"], expected: false },
  { name: '"abc" / "abcd"', args: ["abc", "abcd"], expected: false },
];

export const twoSum = [
  { name: "[2,7,11,15], target 9", args: [[2, 7, 11, 15], 9], expected: [0, 1] },
  { name: "[3,2,4], target 6", args: [[3, 2, 4], 6], expected: [1, 2] },
  { name: "[3,3], target 6", args: [[3, 3], 6], expected: [0, 1] },
  { name: "[-1,-2,-3,-4,-5], target -8", args: [[-1, -2, -3, -4, -5], -8], expected: [2, 4] },
  { name: "[1,2,3], target 7 (no pair)", args: [[1, 2, 3], 7], expected: null },
];

export const balancedBrackets = [
  { name: '"()"', args: ["()"], expected: true },
  { name: '"()[]{}"', args: ["()[]{}"], expected: true },
  { name: '"{[()]}"', args: ["{[()]}"], expected: true },
  { name: '"(]"', args: ["(]"], expected: false },
  { name: '"([)]"', args: ["([)]"], expected: false },
  { name: '"(("', args: ["(("], expected: false },
  { name: '")("', args: [")("], expected: false },
  { name: '"" (empty)', args: [""], expected: true },
  { name: '"sum(a[0], {b: 1})" (ignores other characters)', args: ["sum(a[0], {b: 1})"], expected: true },
];

export const fibonacci = [
  { name: "fibonacci(0)", args: [0], expected: 0 },
  { name: "fibonacci(1)", args: [1], expected: 1 },
  { name: "fibonacci(2)", args: [2], expected: 1 },
  { name: "fibonacci(10)", args: [10], expected: 55 },
  { name: "fibonacci(30)", args: [30], expected: 832040 },
  {
    name: "fibonacci(40) in under 50ms, then fibonacci(70)",
    expected: 190392490709135,
    run: (fn) => {
      const start = performance.now();
      fn(40);
      const elapsed = performance.now() - start;
      if (elapsed > 50) {
        throw new Error(`fibonacci(40) took ${Math.round(elapsed)}ms — use memoization or iteration`);
      }
      return fn(70);
    },
  },
];

export const flatten = [
  { name: "[1, [2, 3]]", args: [[1, [2, 3]]], expected: [1, 2, 3] },
  { name: "[1, [2, [3, [4]]], 5]", args: [[1, [2, [3, [4]]], 5]], expected: [1, 2, 3, 4, 5] },
  { name: "[]", args: [[]], expected: [] },
  { name: "[[], [[]]]", args: [[[], [[]]]], expected: [] },
  { name: '["a", ["b", ["c"]]]', args: [["a", ["b", ["c"]]]], expected: ["a", "b", "c"] },
  {
    name: "does not use Array.prototype.flat()",
    expected: [1, 2, 3],
    run: (fn) => {
      const original = Array.prototype.flat;
      Array.prototype.flat = () => {
        throw new Error("Using .flat() is not allowed 😉");
      };
      try {
        return fn([1, [2, [3]]]);
      } finally {
        Array.prototype.flat = original;
      }
    },
  },
];

const SORTED_LIST = [1, 3, 5, 7, 9, 11];

export const binarySearch = [
  { name: "find 7 in [1,3,5,7,9,11]", args: [SORTED_LIST, 7], expected: 3 },
  { name: "find 1 (first)", args: [SORTED_LIST, 1], expected: 0 },
  { name: "find 11 (last)", args: [SORTED_LIST, 11], expected: 5 },
  { name: "find 4 (missing)", args: [SORTED_LIST, 4], expected: -1 },
  { name: "empty list", args: [[], 1], expected: -1 },
  { name: "single-item list", args: [[5], 5], expected: 0 },
  {
    name: "1,000,000 items with at most 64 reads",
    expected: "ok",
    run: (fn) => {
      const base = Array.from({ length: 1_000_000 }, (_, i) => i * 2);
      let reads = 0;
      const list = new Proxy(base, {
        get(target, prop, receiver) {
          if (typeof prop === "string" && /^\d+$/.test(prop)) reads++;
          return Reflect.get(target, prop, receiver);
        },
      });
      const index = fn(list, 1_234_566);
      if (index !== 617_283) return `returned ${index} (expected 617283)`;
      return reads <= 64 ? "ok" : `${reads} index reads (max 64)`;
    },
  },
];

export const wordFrequency = [
  { name: '"a b a"', args: ["a b a"], expected: { a: 2, b: 1 } },
  {
    name: '"Hello, hello! How are you?"',
    args: ["Hello, hello! How are you?"],
    expected: { hello: 2, how: 1, are: 1, you: 1 },
  },
  { name: '"" (empty)', args: [""], expected: {} },
  { name: '"  extra   spaces  "', args: ["  extra   spaces  "], expected: { extra: 1, spaces: 1 } },
  { name: '"Café, CAFÉ, naïve!" (keeps accents)', args: ["Café, CAFÉ, naïve!"], expected: { "café": 2, "naïve": 1 } },
  {
    name: '"The cat and the hat. THE END!"',
    args: ["The cat and the hat. THE END!"],
    expected: { the: 3, cat: 1, and: 1, hat: 1, end: 1 },
  },
];

const task = (id, text, completed = false) => ({ id, text, completed });

export const todoList = [
  {
    name: "add to an empty list",
    args: [[], { type: "add", id: 1, text: "Study" }],
    expected: [task(1, "Study")],
  },
  {
    name: "add to the end + trim the text",
    args: [[task(1, "Study")], { type: "add", id: 2, text: "  Read  " }],
    expected: [task(1, "Study"), task(2, "Read")],
  },
  {
    name: "adding empty text returns the SAME state",
    expected: true,
    run: (fn) => {
      const state = [task(1, "Study")];
      return fn(state, { type: "add", id: 2, text: "   " }) === state;
    },
  },
  {
    name: "toggle",
    args: [[task(1, "A"), task(2, "B")], { type: "toggle", id: 2 }],
    expected: [task(1, "A"), task(2, "B", true)],
  },
  {
    name: "remove",
    args: [[task(1, "A"), task(2, "B")], { type: "remove", id: 1 }],
    expected: [task(2, "B")],
  },
  {
    name: "clear_completed",
    args: [[task(1, "A", true), task(2, "B"), task(3, "C", true)], { type: "clear_completed" }],
    expected: [task(2, "B")],
  },
  {
    name: "does not modify the original state (immutability)",
    expected: "ok",
    run: (fn) => {
      const state = Object.freeze([Object.freeze(task(1, "A"))]);
      try {
        const next = fn(state, { type: "toggle", id: 1 });
        if (next === state) return "returned the same reference on toggle";
      } catch (e) {
        if (e.message === NOT_IMPLEMENTED) throw e;
        return `tried to modify the state: ${e.message}`;
      }
      return "ok";
    },
  },
  {
    name: "unknown action returns the SAME state",
    expected: true,
    run: (fn) => {
      const state = [task(1, "A")];
      return fn(state, { type: "whatever" }) === state;
    },
  },
];

export const debounce = [
  {
    name: "several quick calls run only the last one",
    expected: [3],
    run: async (fn) => {
      const calls = [];
      const d = fn((x) => calls.push(x), 50);
      d(1);
      d(2);
      d(3);
      await sleep(120);
      return calls;
    },
  },
  {
    name: "does not run before the wait time",
    expected: 0,
    run: async (fn) => {
      let calls = 0;
      const d = fn(() => calls++, 80);
      d();
      await sleep(30);
      const before = calls;
      await sleep(80);
      return before;
    },
  },
  {
    name: "spaced-out calls all run",
    expected: [1, 2],
    run: async (fn) => {
      const calls = [];
      const d = fn((x) => calls.push(x), 40);
      d(1);
      await sleep(90);
      d(2);
      await sleep(90);
      return calls;
    },
  },
  {
    name: "passes along all arguments",
    expected: ["a", "b", "c"],
    run: async (fn) => {
      let received = null;
      const d = fn((...args) => (received = args), 30);
      d("a", "b", "c");
      await sleep(80);
      return received;
    },
  },
];

const TEN = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const page = (items, currentPage, hasPrevious, hasNext, totalPages = 4, totalItems = 10) => ({
  items, currentPage, totalPages, totalItems, hasPrevious, hasNext,
});

export const pagination = [
  { name: "page 1 of 4", args: [TEN, 1, 3], expected: page([1, 2, 3], 1, false, true) },
  { name: "page 2 of 4", args: [TEN, 2, 3], expected: page([4, 5, 6], 2, true, true) },
  { name: "last, partial page", args: [TEN, 4, 3], expected: page([10], 4, true, false) },
  { name: "page 99 becomes the last", args: [TEN, 99, 3], expected: page([10], 4, true, false) },
  { name: "page 0 becomes the first", args: [TEN, 0, 3], expected: page([1, 2, 3], 1, false, true) },
  { name: "everything on one page", args: [TEN, 1, 20], expected: page(TEN, 1, false, false, 1) },
  { name: "empty list", args: [[], 1, 5], expected: page([], 1, false, false, 1, 0) },
];

const VALID = { name: "Ann Smith", email: "ann@email.com", password: "Secret123", confirmPassword: "Secret123" };

// Only compares WHICH fields have errors (the message text is up to you)
const fieldsWithErrors = (data) => (fn) => {
  const errors = fn(data);
  return Object.keys(errors)
    .filter((k) => typeof errors[k] === "string" && errors[k].trim())
    .sort();
};

export const formValidation = [
  { name: "all valid returns {}", expected: [], run: fieldsWithErrors(VALID) },
  {
    name: "all empty",
    expected: ["confirmPassword", "email", "name", "password"],
    run: fieldsWithErrors({ name: "", email: "", password: "", confirmPassword: "" }),
  },
  { name: 'name "Al" (too short)', expected: ["name"], run: fieldsWithErrors({ ...VALID, name: "Al" }) },
  { name: 'name "  Al  " (spaces don\'t count)', expected: ["name"], run: fieldsWithErrors({ ...VALID, name: "  Al  " }) },
  { name: 'email "ann@"', expected: ["email"], run: fieldsWithErrors({ ...VALID, email: "ann@" }) },
  { name: 'email "ann.com"', expected: ["email"], run: fieldsWithErrors({ ...VALID, email: "ann.com" }) },
  { name: 'email "ann smith@email.com"', expected: ["email"], run: fieldsWithErrors({ ...VALID, email: "ann smith@email.com" }) },
  {
    name: 'password "secret123" (no uppercase)',
    expected: ["password"],
    run: fieldsWithErrors({ ...VALID, password: "secret123", confirmPassword: "secret123" }),
  },
  {
    name: 'password "StrongPass" (no digit)',
    expected: ["password"],
    run: fieldsWithErrors({ ...VALID, password: "StrongPass", confirmPassword: "StrongPass" }),
  },
  {
    name: 'password "Ab1" (too short)',
    expected: ["password"],
    run: fieldsWithErrors({ ...VALID, password: "Ab1", confirmPassword: "Ab1" }),
  },
  {
    name: "confirmation doesn't match",
    expected: ["confirmPassword"],
    run: fieldsWithErrors({ ...VALID, confirmPassword: "Secret124" }),
  },
];

const _ = null;

export const ticTacToe = [
  { name: "empty board", args: [[_, _, _, _, _, _, _, _, _]], expected: null },
  { name: "top row (X)", args: [["X", "X", "X", _, "O", _, "O", _, _]], expected: "X" },
  { name: "middle row (O)", args: [["X", _, "X", "O", "O", "O", "X", _, _]], expected: "O" },
  { name: "left column (O)", args: [["O", "X", _, "O", "X", _, "O", _, "X"]], expected: "O" },
  { name: "right column (X)", args: [["O", "O", "X", _, _, "X", _, _, "X"]], expected: "X" },
  { name: "main diagonal (X)", args: [["X", "O", _, "O", "X", _, _, _, "X"]], expected: "X" },
  { name: "anti-diagonal (O)", args: [["X", "X", "O", _, "O", _, "O", _, "X"]], expected: "O" },
  { name: "draw", args: [["X", "O", "X", "X", "O", "O", "O", "X", "X"]], expected: null },
  { name: "game in progress", args: [["X", _, _, _, "O", _, _, _, "X"]], expected: null },
];

const PENS = [{ name: "Pen", price: 2.5, quantity: 4 }];
const MIXED = [
  { name: "T-shirt", price: 19.9, quantity: 3 },
  { name: "Sticker", price: 5.55, quantity: 2 },
];
const PRICEY = [{ name: "Sneakers", price: 150, quantity: 1 }];

export const shoppingCart = [
  { name: "empty cart", args: [[], undefined], expected: { subtotal: 0, discount: 0, total: 0 } },
  { name: "4 pens at $2.50", args: [PENS, undefined], expected: { subtotal: 10, discount: 0, total: 10 } },
  { name: "several items (rounding)", args: [MIXED, ""], expected: { subtotal: 70.8, discount: 0, total: 70.8 } },
  { name: "TENOFF coupon", args: [MIXED, "TENOFF"], expected: { subtotal: 70.8, discount: 7.08, total: 63.72 } },
  { name: 'coupon " tenoff " (lower case and spaces)', args: [PENS, " tenoff "], expected: { subtotal: 10, discount: 1, total: 9 } },
  { name: "MINUS20 coupon under $100", args: [MIXED, "MINUS20"], expected: { subtotal: 70.8, discount: 0, total: 70.8 } },
  { name: "MINUS20 coupon over $100", args: [PRICEY, "MINUS20"], expected: { subtotal: 150, discount: 20, total: 130 } },
  { name: "invalid coupon", args: [PRICEY, "XYZ"], expected: { subtotal: 150, discount: 0, total: 150 } },
];

export const fetchApi = [
  {
    name: "returns an array with 10 users",
    expected: 10,
    run: async (fn) => {
      const users = await fn();
      if (!Array.isArray(users)) throw new Error("did not return an array");
      return users.length;
    },
  },
  {
    name: "maps the fields of the first user",
    expected: { id: 1, name: "Leanne Graham", email: "Sincere@april.biz", city: "Gwenborough" },
    run: async (fn) => (await fn())[0],
  },
  {
    name: "throws when the response is not OK (status 500)",
    expected: "threw an error",
    run: async (fn) => {
      const originalFetch = globalThis.fetch;
      globalThis.fetch = async () => new Response("error", { status: 500 });
      try {
        await fn();
        return "did not throw";
      } catch (e) {
        if (e.message === NOT_IMPLEMENTED) throw e;
        return "threw an error";
      } finally {
        globalThis.fetch = originalFetch;
      }
    },
  },
];
