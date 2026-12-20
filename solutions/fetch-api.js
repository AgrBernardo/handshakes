/**
 * FETCH FROM AN API
 *
 * The loading / error / list screen is ready — you implement the request.
 *
 * Endpoint: https://jsonplaceholder.typicode.com/users  (free public API)
 *
 * Receives: nothing
 *
 * Must return:
 *   Promise<Array<{ id: number, name: string, email: string, city: string }>>
 *   Map the API fields like this:
 *     id    <- user.id
 *     name  <- user.name
 *     email <- user.email
 *     city  <- user.address.city
 *   (only these 4 fields — nothing else)
 *
 * Rules:
 *   - If the response is not OK (response.ok === false), THROW an error
 *     (fetch does not throw on its own for 404/500 statuses!)
 *
 * Example item:
 *   { id: 1, name: "Leanne Graham", email: "Sincere@april.biz", city: "Gwenborough" }
 */
export async function fetchUsers() {
  // TODO: implement here (async/await + fetch)
  throw new Error("Not implemented");
}
