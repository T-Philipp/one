/**
 * Zufallsauswahl wie aus einem gemischten Stapel: Jedes Wort kommt einmal
 * dran, bevor sich etwas wiederholt, und nie zweimal direkt hintereinander.
 */

export type RandomInt = (maxExclusive: number) => number

/** Kryptografisch sauberer Zufall ohne Modulo-Verzerrung. */
export const cryptoRandomInt: RandomInt = (maxExclusive) => {
  const limit = Math.floor(0x1_0000_0000 / maxExclusive) * maxExclusive
  const buf = new Uint32Array(1)
  for (;;) {
    crypto.getRandomValues(buf)
    const n = buf[0] ?? 0
    if (n < limit) return n % maxExclusive
  }
}

export function shuffle<T>(items: readonly T[], rnd: RandomInt): T[] {
  const a = [...items]
  for (let i = a.length - 1; i > 0; i--) {
    const j = rnd(i + 1)
    const tmp = a[i] as T
    a[i] = a[j] as T
    a[j] = tmp
  }
  return a
}

export function createDeck<T>(
  items: readonly T[],
  rnd: RandomInt = cryptoRandomInt
) {
  if (items.length === 0) throw new Error('Keine Einträge vorhanden')
  let stack: T[] = []
  let last: T | undefined

  return function next(): T {
    if (stack.length === 0) {
      stack = shuffle(items, rnd)
      // Beim Neumischen nicht mit dem zuletzt gezogenen Wort beginnen.
      if (stack.length > 1 && stack[stack.length - 1] === last) {
        stack.unshift(stack.pop() as T)
      }
    }
    last = stack.pop() as T
    return last
  }
}
