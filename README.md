# 🤝 Handshakes

The most common technical challenges ("handshakes") from software development interviews, to practice.
Each page explains the challenge and comes with a ready-made UI (playground) and automated tests —
**the logic is up to you**.

Stack: JavaScript + React 19 + Next.js 16 (App Router).

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## How it works

```
solutions/    ← ✍️  YOUR PART: one file per handshake, with the function to implement
tests/        ← test cases for each challenge (no need to touch)
app/          ← pages (Next.js): home + one page per handshake in app/handshakes/<name>
components/   ← page layout, test runner and theme toggle
data/         ← handshake registry (title, summary, hints)
lib/          ← testing helpers
```

1. Open a handshake in the browser and read the summary.
2. Open the matching file in `solutions/`. The comment at the top tells you **what the function
   receives, what it must return, and gives examples**.
3. Delete the `throw new Error("Not implemented")` and write your solution.
4. Save: the page reloads, the tests run again, and the playground starts using your function.
5. The home page shows your overall progress.

## Handshakes

| Category | Challenge | File |
| --- | --- | --- |
| Algorithms | FizzBuzz | `solutions/fizzbuzz.js` |
| Algorithms | Palindrome | `solutions/palindrome.js` |
| Algorithms | Anagram | `solutions/anagram.js` |
| Algorithms | Fibonacci (memoization) | `solutions/fibonacci.js` |
| Algorithms | Binary search | `solutions/binary-search.js` |
| Data structures | Two Sum | `solutions/two-sum.js` |
| Data structures | Balanced brackets | `solutions/balanced-brackets.js` |
| Data structures | Flatten | `solutions/flatten.js` |
| Data structures | Word frequency | `solutions/word-frequency.js` |
| React / Front-end | Todo List (reducer) | `solutions/todo-list.js` |
| React / Front-end | Debounce | `solutions/debounce.js` |
| React / Front-end | Pagination | `solutions/pagination.js` |
| React / Front-end | Form validation | `solutions/form-validation.js` |
| React / Front-end | Tic-tac-toe | `solutions/tic-tac-toe.js` |
| React / Front-end | Shopping cart | `solutions/shopping-cart.js` |
| React / Front-end | Fetch from an API | `solutions/fetch-api.js` |

Some tests go beyond comparing return values: Fibonacci times `fibonacci(40)`, binary search counts
array reads on a 1,000,000-item list, flatten disables `.flat()`, the todo reducer gets a frozen
state to catch mutations, and the fetch test simulates an HTTP 500.

## Adding a new handshake

1. Create `solutions/<name>.js` with the function and a comment explaining input/output.
2. Add its test cases to `tests/index.js`.
3. Register the challenge in `data/handshakes.js`.
4. Create the page `app/handshakes/<name>/page.js` using `<HandshakeLayout slug="<name>">`.

## Credits and references

No code was copied from other projects: the UI, tests and challenge descriptions were written for
this repository. The challenges themselves are interview classics, and these sources served as
reference and are great for further study:

- [trekhleb/javascript-algorithms](https://github.com/trekhleb/javascript-algorithms) — algorithms and data structures in JavaScript (Fibonacci, binary search, stack, etc.).
- [yangshun/front-end-interview-handbook](https://github.com/yangshun/front-end-interview-handbook) — front-end interview questions (debounce, flatten, todo list and more).
- [LeetCode](https://leetcode.com/) — problems [1. Two Sum](https://leetcode.com/problems/two-sum/) and [20. Valid Parentheses](https://leetcode.com/problems/valid-parentheses/).
- [Official React tutorial (react.dev)](https://react.dev/learn/tutorial-tic-tac-toe) — the tic-tac-toe game and its `calculateWinner` function, which inspired the handshake of the same name.
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (by typicode) — the public REST API used in the fetch challenge.
