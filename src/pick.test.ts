import { describe, expect, it } from 'vitest'
import words from './words.json'
import { createDeck, cryptoRandomInt, shuffle } from './pick'

describe('Wortliste', () => {
  it('ist bereinigt', () => {
    expect(words.length).toBeGreaterThan(100)
    expect(new Set(words).size).toBe(words.length)
    for (const w of words) expect(w).toMatch(/^[A-Za-zÄÖÜäöüß]+$/)
  })
})

describe('Zufall', () => {
  it('cryptoRandomInt bleibt im Bereich', () => {
    for (let i = 0; i < 2000; i++) {
      const n = cryptoRandomInt(7)
      expect(n).toBeGreaterThanOrEqual(0)
      expect(n).toBeLessThan(7)
    }
  })

  it('shuffle verliert und verdoppelt nichts', () => {
    const items = [1, 2, 3, 4, 5, 6]
    expect(shuffle(items, cryptoRandomInt).sort()).toEqual(items)
  })

  it('jedes Wort einmal pro Durchgang, keine direkte Wiederholung', () => {
    const items = ['a', 'b', 'c', 'd']
    const deck = createDeck(items)
    let prev: string | undefined
    for (let round = 0; round < 50; round++) {
      const seen = new Set<string>()
      for (let i = 0; i < items.length; i++) {
        const w = deck.draw()
        expect(w).toBeDefined()
        expect(w).not.toBe(prev)
        seen.add(w as string)
        prev = w
      }
      expect(seen.size).toBe(items.length)
      expect(deck.draw()).toBeUndefined()
      deck.reset()
    }
  })

  it('zählt die übrigen Einträge', () => {
    const deck = createDeck(['a', 'b', 'c'])
    expect(deck.size).toBe(3)
    expect(deck.remaining).toBe(3)
    deck.draw()
    expect(deck.remaining).toBe(2)
    deck.draw()
    deck.draw()
    expect(deck.remaining).toBe(0)
    deck.reset()
    expect(deck.remaining).toBe(3)
  })

  it('leere Liste ist ein Fehler', () => {
    expect(() => createDeck([])).toThrow()
  })
})
