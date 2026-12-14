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
    const next = createDeck(items)
    let prev = ''
    for (let round = 0; round < 50; round++) {
      const seen = new Set<string>()
      for (let i = 0; i < items.length; i++) {
        const w = next()
        expect(w).not.toBe(prev)
        seen.add(w)
        prev = w
      }
      expect(seen.size).toBe(items.length)
    }
  })

  it('leere Liste ist ein Fehler', () => {
    expect(() => createDeck([])).toThrow()
  })
})
