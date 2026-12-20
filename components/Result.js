import { format } from "@/lib/testing";

/** Shows your function's return value in the playground (or the error it threw). */
export default function Result({ result, label = "Returned" }) {
  if (!result) return null;
  if (result.error) {
    return (
      <div className="result error">
        <span>Error:</span> {result.error}
      </div>
    );
  }
  return (
    <div className="result">
      <span>{label}:</span> <code>{format(result.value)}</code>
    </div>
  );
}
