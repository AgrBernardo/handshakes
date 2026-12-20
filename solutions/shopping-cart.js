/**
 * SHOPPING CART
 *
 * Receives:
 *   items  (Array<{ name: string, price: number, quantity: number }>)
 *   coupon (string | undefined)
 *
 * Must return:
 *   { subtotal: number, discount: number, total: number }
 *   All rounded to 2 decimal places (careful: 0.1 + 0.2 !== 0.3 in JS).
 *     Hint: Math.round(value * 100) / 100
 *
 * Rules:
 *   subtotal = sum of price * quantity
 *   Coupons (ignore upper/lower case and surrounding spaces):
 *     "TENOFF"  -> 10% off the subtotal
 *     "MINUS20" -> $20 off, but only if the subtotal is >= 100 (otherwise 0)
 *     anything else / empty / undefined -> discount 0
 *   total = subtotal - discount (never negative)
 *
 * Example:
 *   calculateCart([{ name: "Pen", price: 2.5, quantity: 4 }], "tenoff")
 *   => { subtotal: 10, discount: 1, total: 9 }
 */
export function calculateCart(items, coupon) {
  // TODO: implement here
  throw new Error("Not implemented");
}
