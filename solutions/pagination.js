/**
 * PAGINATION
 *
 * Receives:
 *   items   (any[])  — the full list
 *   page    (number) — requested page, starting at 1
 *   perPage (number) — number of items per page (> 0)
 *
 * Must return an object:
 *   {
 *     items:       any[]   — only the items on the current page
 *     currentPage: number  — the page actually shown
 *     totalPages:  number  — total number of pages (at least 1, even for an empty list)
 *     totalItems:  number  — length of the full list
 *     hasPrevious: boolean — is there a page before the current one?
 *     hasNext:     boolean — is there a page after the current one?
 *   }
 *
 * Rules:
 *   - If `page` < 1, use 1. If `page` > totalPages, use totalPages.
 *
 * Example (items = [1..10], perPage = 3):
 *   paginate(items, 2, 3) => {
 *     items: [4, 5, 6], currentPage: 2, totalPages: 4, totalItems: 10,
 *     hasPrevious: true, hasNext: true
 *   }
 */
export function paginate(items, page, perPage) {
  // TODO: implement here
  throw new Error("Not implemented");
}
