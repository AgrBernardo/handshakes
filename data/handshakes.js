// Central registry: each handshake has metadata, the function you implement
// (in /solutions) and its test cases (in /tests).

import * as tests from "@/tests";
import { fizzBuzz } from "@/solutions/fizzbuzz";
import { isPalindrome } from "@/solutions/palindrome";
import { isAnagram } from "@/solutions/anagram";
import { twoSum } from "@/solutions/two-sum";
import { isBalanced } from "@/solutions/balanced-brackets";
import { fibonacci } from "@/solutions/fibonacci";
import { flatten } from "@/solutions/flatten";
import { binarySearch } from "@/solutions/binary-search";
import { countWords } from "@/solutions/word-frequency";
import { todoReducer } from "@/solutions/todo-list";
import { debounce } from "@/solutions/debounce";
import { paginate } from "@/solutions/pagination";
import { validateForm } from "@/solutions/form-validation";
import { calculateWinner } from "@/solutions/tic-tac-toe";
import { calculateCart } from "@/solutions/shopping-cart";
import { fetchUsers } from "@/solutions/fetch-api";

export const CATEGORIES = ["Algorithms", "Data structures", "React / Front-end"];

export const HANDSHAKES = [
  {
    slug: "fizzbuzz",
    title: "FizzBuzz",
    category: "Algorithms",
    difficulty: "Easy",
    summary: [
      "The \"hello world\" of interviews. Count from 1 to n replacing multiples of 3 with \"Fizz\", multiples of 5 with \"Buzz\" and multiples of both with \"FizzBuzz\".",
      "It looks trivial, but it filters out people who aren't comfortable with loops, the modulo operator (%) and condition order — checking 3 before 15 is the classic mistake.",
    ],
    evaluates: ["Loops", "The % operator", "Condition order"],
    file: "solutions/fizzbuzz.js",
    signature: "fizzBuzz(n: number): string[]",
    hints: [
      "Test the 15 case first (divisible by both 3 and 5).",
      "An elegant alternative: concatenate \"Fizz\" and \"Buzz\" into a string and use the number if it ends up empty.",
    ],
    fn: fizzBuzz,
    cases: tests.fizzbuzz,
  },
  {
    slug: "palindrome",
    title: "Palindrome",
    category: "Algorithms",
    difficulty: "Easy",
    summary: [
      "Check whether a text reads the same backwards, like \"racecar\" or \"A man, a plan, a canal: Panama\".",
      "The real challenge is normalizing the input: case, spaces, punctuation and accents.",
    ],
    evaluates: ["String manipulation", "Regex", "Two pointers"],
    file: "solutions/palindrome.js",
    signature: "isPalindrome(text: string): boolean",
    hints: [
      "Normalize first, compare afterwards.",
      "Simple version: compare with split('').reverse().join(''). The impressive version: two pointers (start and end) walking towards the middle, without creating a new string.",
    ],
    fn: isPalindrome,
    cases: tests.palindrome,
  },
  {
    slug: "anagram",
    title: "Anagram",
    category: "Algorithms",
    difficulty: "Easy",
    summary: [
      "Two words are anagrams when they use exactly the same letters, in the same amounts (\"listen\" and \"silent\").",
      "It's a gateway to talking about complexity: sorting (O(n log n)) vs. counting frequencies with a map (O(n)).",
    ],
    evaluates: ["Hash map / counting", "Complexity", "Normalization"],
    file: "solutions/anagram.js",
    signature: "isAnagram(a: string, b: string): boolean",
    hints: [
      "If the lengths (after normalizing) differ, you can return false right away.",
      "Count the letters of `a` adding up and those of `b` subtracting: at the end, every count must be 0.",
    ],
    fn: isAnagram,
    cases: tests.anagram,
  },
  {
    slug: "two-sum",
    title: "Two Sum",
    category: "Data structures",
    difficulty: "Easy",
    summary: [
      "Given an array and a target, find the indices of the two numbers that add up to the target. It's LeetCode problem #1 and probably the most asked question in the world.",
      "The interviewer wants to see you go from O(n²) brute force to the O(n) solution with a Map.",
    ],
    evaluates: ["Map / hash table", "Time × memory trade-off", "Explaining your reasoning"],
    file: "solutions/two-sum.js",
    signature: "twoSum(nums: number[], target: number): [number, number] | null",
    hints: [
      "For each number x, what you're looking for is (target - x). Have you seen that number before?",
      "Store each number's value → index in a Map BEFORE moving on to the next one.",
    ],
    fn: twoSum,
    cases: tests.twoSum,
  },
  {
    slug: "balanced-brackets",
    title: "Balanced brackets",
    category: "Data structures",
    difficulty: "Easy",
    summary: [
      "Check whether every ( [ { in a text is closed correctly and in the right order.",
      "It's the classic STACK example: the last one opened must be the first one closed.",
    ],
    evaluates: ["Stack", "Edge cases"],
    file: "solutions/balanced-brackets.js",
    signature: "isBalanced(text: string): boolean",
    hints: [
      "An object like { ')': '(', ']': '[', '}': '{' } makes it easy to find each closer's pair.",
      "Don't forget: at the end, the stack must be empty.",
    ],
    fn: isBalanced,
    cases: tests.balancedBrackets,
  },
  {
    slug: "fibonacci",
    title: "Fibonacci",
    category: "Algorithms",
    difficulty: "Medium",
    summary: [
      "Compute the n-th Fibonacci number (0, 1, 1, 2, 3, 5, 8, ...).",
      "Plain recursion is pretty but blows up at O(2^n). The goal is to show you know memoization or the iterative O(n) version.",
    ],
    evaluates: ["Recursion", "Memoization", "Dynamic programming"],
    file: "solutions/fibonacci.js",
    signature: "fibonacci(n: number): number",
    hints: [
      "Iterative: keep only the last two values and move forward.",
      "Memoization: a cache object/Map outside the recursive function.",
      "Careful: the naive version may freeze the tab for a few seconds during the timing test.",
    ],
    fn: fibonacci,
    cases: tests.fibonacci,
  },
  {
    slug: "flatten",
    title: "Flatten",
    category: "Data structures",
    difficulty: "Medium",
    summary: [
      "Turn an array nested at any depth ([1, [2, [3]]]) into a flat array ([1, 2, 3]) — without using .flat().",
      "Very common in front-end interviews to assess recursion and knowledge of array methods.",
    ],
    evaluates: ["Recursion", "Array.isArray", "reduce / spread"],
    file: "solutions/flatten.js",
    signature: "flatten(list: any[]): any[]",
    hints: [
      "Array.isArray(x) tells you whether you need to go one level deeper.",
      "With reduce: acc.concat(Array.isArray(x) ? flatten(x) : x).",
    ],
    fn: flatten,
    cases: tests.flatten,
  },
  {
    slug: "binary-search",
    title: "Binary search",
    category: "Algorithms",
    difficulty: "Medium",
    summary: [
      "Find a number in a SORTED list by halving the search range at each step — O(log n) instead of O(n).",
      "The tests count how many array positions you read: with 1 million items, binary search needs about 20 steps.",
    ],
    evaluates: ["O(log n) complexity", "Off-by-one errors", "Pointer loops"],
    file: "solutions/binary-search.js",
    signature: "binarySearch(list: number[], target: number): number",
    hints: [
      "Use two pointers: low = 0 and high = list.length - 1, while low <= high.",
      "mid = Math.floor((low + high) / 2). If list[mid] < target, the target is to the right.",
    ],
    fn: binarySearch,
    cases: tests.binarySearch,
  },
  {
    slug: "word-frequency",
    title: "Word frequency",
    category: "Data structures",
    difficulty: "Easy",
    summary: [
      "Count how many times each word appears in a text, ignoring case and punctuation.",
      "It assesses using objects/Maps as counters — the basis of many bigger problems (top K words, finding duplicates, etc.).",
    ],
    evaluates: ["Objects as maps", "Unicode regex", "split / trim"],
    file: "solutions/word-frequency.js",
    signature: "countWords(text: string): Record<string, number>",
    hints: [
      "split(/\\s+/) splits on one or more spaces — but watch out for empty strings at the ends.",
      "counts[word] = (counts[word] || 0) + 1",
    ],
    fn: countWords,
    cases: tests.wordFrequency,
  },
  {
    slug: "todo-list",
    title: "Todo List",
    category: "React / Front-end",
    difficulty: "Easy",
    summary: [
      "The most classic React handshake: add tasks, mark them as done and remove them.",
      "Here the UI is ready and you write the state logic as a reducer — which assesses immutability, the most important state concept in React.",
    ],
    evaluates: ["useReducer / Redux", "Immutability", "map / filter / spread"],
    file: "solutions/todo-list.js",
    signature: "todoReducer(state: Task[], action: Action): Task[]",
    hints: [
      "Add: [...state, newTask]. Remove: state.filter(...). Toggle: state.map(...) with a spread on the changed task.",
      "Never use push, splice or direct assignment (task.completed = ...) on the state you receive.",
    ],
    fn: todoReducer,
    cases: tests.todoList,
  },
  {
    slug: "debounce",
    title: "Debounce",
    category: "React / Front-end",
    difficulty: "Medium",
    summary: [
      "Create a function that delays execution until the user STOPS calling it for a while — used in search-as-you-type so you don't fire one request per keystroke.",
      "It's one of the favorite front-end questions because it tests closures and timers at the same time.",
    ],
    evaluates: ["Closures", "setTimeout / clearTimeout", "Higher-order functions"],
    file: "solutions/debounce.js",
    signature: "debounce(fn: Function, wait: number): Function",
    hints: [
      "Declare `let timer` outside the returned function so it survives between calls.",
      "On every call: clearTimeout(timer) and a new setTimeout that calls fn(...args).",
      "A common follow-up question: how is it different from throttle?",
    ],
    fn: debounce,
    cases: tests.debounce,
  },
  {
    slug: "pagination",
    title: "Pagination",
    category: "React / Front-end",
    difficulty: "Easy",
    summary: [
      "Split a list into pages and tell the UI what to show: the page's items, the total number of pages and whether there are previous/next buttons.",
      "It assesses index arithmetic (slice), edge cases and separating logic from UI.",
    ],
    evaluates: ["slice", "Math.ceil", "Edge cases"],
    file: "solutions/pagination.js",
    signature: "paginate(items: any[], page: number, perPage: number): Page",
    hints: [
      "Start index = (page - 1) * perPage.",
      "Math.max(1, Math.ceil(total / perPage)) guarantees at least 1 page.",
    ],
    fn: paginate,
    cases: tests.pagination,
  },
  {
    slug: "form-validation",
    title: "Form validation",
    category: "React / Front-end",
    difficulty: "Medium",
    summary: [
      "Validate a sign-up form (name, email, password and confirmation) and return the error message for each field.",
      "Every real app has forms. The challenge assesses regex, business rules and a return shape that's easy for the UI to consume.",
    ],
    evaluates: ["Regex", "Business rules", "Data shape for the UI"],
    file: "solutions/form-validation.js",
    signature: "validateForm(data): Record<string, string>",
    hints: [
      "Start with const errors = {} and add errors.field = 'message' as you go.",
      "Simple email: /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/",
      "Password: /\\d/ tests for a digit, /[A-Z]/ tests for an uppercase letter.",
    ],
    fn: validateForm,
    cases: tests.formValidation,
  },
  {
    slug: "tic-tac-toe",
    title: "Tic-tac-toe",
    category: "React / Front-end",
    difficulty: "Medium",
    summary: [
      "Write the winning rule of a tic-tac-toe game. The board and turn switching are already done.",
      "Made popular by the official React tutorial, it assesses data modeling (an array of 9 squares) and derived state.",
    ],
    evaluates: ["Data modeling", "Derived state", "Arrays"],
    file: "solutions/tic-tac-toe.js",
    signature: "calculateWinner(squares: Array<'X' | 'O' | null>): 'X' | 'O' | null",
    hints: [
      "There are 8 winning lines: 3 rows, 3 columns and 2 diagonals.",
      "For each [a, b, c]: if squares[a] exists and equals squares[b] and squares[c], you found the winner.",
    ],
    fn: calculateWinner,
    cases: tests.ticTacToe,
  },
  {
    slug: "shopping-cart",
    title: "Shopping cart",
    category: "React / Front-end",
    difficulty: "Medium",
    summary: [
      "Compute the subtotal, coupon discount and total of a shopping cart.",
      "A very common e-commerce challenge: it assesses reduce, business rules and the infamous floating-point problem (0.1 + 0.2).",
    ],
    evaluates: ["reduce", "Floating point", "Business rules"],
    file: "solutions/shopping-cart.js",
    signature: "calculateCart(items, coupon?): { subtotal, discount, total }",
    hints: [
      "items.reduce((sum, item) => sum + item.price * item.quantity, 0)",
      "Round only the final values with Math.round(v * 100) / 100.",
      "In production, many systems store money in cents (integers) to avoid the problem.",
    ],
    fn: calculateCart,
    cases: tests.shoppingCart,
  },
  {
    slug: "fetch-api",
    title: "Fetch from an API",
    category: "React / Front-end",
    difficulty: "Easy",
    summary: [
      "Fetch users from a public REST API, handle HTTP errors and transform the data into the shape the screen expects.",
      "Almost every front-end take-home has a step like this: it assesses async/await, error handling and data mapping.",
    ],
    evaluates: ["fetch / async-await", "Error handling", "Data mapping"],
    file: "solutions/fetch-api.js",
    signature: "fetchUsers(): Promise<User[]>",
    hints: [
      "const response = await fetch(url); if (!response.ok) throw new Error(...)",
      "const data = await response.json(); then a .map into the new shape.",
    ],
    fn: fetchUsers,
    cases: tests.fetchApi,
  },
];

export function getHandshake(slug) {
  return HANDSHAKES.find((h) => h.slug === slug);
}
