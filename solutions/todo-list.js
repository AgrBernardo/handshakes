/**
 * TODO LIST (reducer)
 *
 * The UI is ready — you implement the state logic
 * as a reducer (the same shape used with useReducer / Redux).
 *
 * Receives:
 *   state  (Task[]) — where Task = { id: number, text: string, completed: boolean }
 *   action (object) — one of the actions below
 *
 * Must return:
 *   Task[] — the NEW state. Never modify `state` directly (immutability!):
 *   use map, filter, spread (...) etc.
 *
 * Actions:
 *   { type: "add", id, text }
 *       Appends { id, text: text.trim(), completed: false } to the END of the list.
 *       If the text (without surrounding spaces) is empty, returns the SAME state.
 *   { type: "toggle", id }
 *       Flips `completed` of the task with that id.
 *   { type: "remove", id }
 *       Removes the task with that id.
 *   { type: "clear_completed" }
 *       Removes all completed tasks.
 *   any other type
 *       Returns the SAME state (same reference).
 *
 * Example:
 *   todoReducer([], { type: "add", id: 1, text: " Study " })
 *   => [{ id: 1, text: "Study", completed: false }]
 */
export function todoReducer(state, action) {
  // TODO: implement here (a switch on action.type is the most common approach)
  throw new Error("Not implemented");
}
