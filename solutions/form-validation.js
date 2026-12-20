/**
 * FORM VALIDATION
 *
 * Receives:
 *   data (object) — { name, email, password, confirmPassword } (all strings)
 *
 * Must return:
 *   object — { [field]: "error message" } ONLY for invalid fields.
 *   If everything is valid, return {}.
 *   (The message text is up to you — it shows up under the field on screen.)
 *
 * Rules:
 *   name:            required, at least 3 characters (ignoring surrounding spaces)
 *   email:           required, format text@text.text (no spaces)
 *   password:        at least 8 characters, at least 1 digit and 1 uppercase letter
 *   confirmPassword: required and equal to password
 *
 * Example:
 *   validateForm({ name: "Al", email: "ann@email.com", password: "Secret123", confirmPassword: "Secret123" })
 *   => { name: "Name must be at least 3 characters" }
 */
export function validateForm(data) {
  // TODO: implement here
  throw new Error("Not implemented");
}
