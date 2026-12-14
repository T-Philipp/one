import './style.css'
import words from './words.json'
import { createDeck } from './pick'

type State = 'hidden' | 'countdown' | 'word' | 'empty'

const $ = (id: string) => {
  const el = document.getElementById(id)
  if (!el) throw new Error(`#${id} fehlt`)
  return el
}
const left = $('left')
const tick = $('tick')
const word = $('word')
const action = $('action')
$('done').textContent = `Alle ${words.length} Begriffe gespielt`

const LABELS: Record<State, string> = {
  hidden: 'Begriff ziehen',
  countdown: 'Abbrechen',
  word: 'Tippen zum Verdecken',
  empty: 'Neu mischen'
}

const deck = createDeck(words)
let state: State = 'hidden'
let timer: number | undefined

function show(next: State) {
  state = next
  document.body.dataset.state = next
  action.textContent = LABELS[next]
  left.textContent = `${deck.remaining} übrig`
}

function countdown(n: number) {
  tick.textContent = String(n)
  timer = window.setTimeout(() => (n > 1 ? countdown(n - 1) : reveal()), 1000)
}

function reveal() {
  const next = deck.draw()
  if (next === undefined) return show('empty')
  word.textContent = next
  // Lange Wörter kleiner setzen, damit sie auf eine Zeile passen (CSS rechnet).
  word.style.setProperty('--len', String(next.length))
  navigator.vibrate?.(200)
  show('word')
}

// Ein Tipp irgendwo auf dem Bildschirm macht das Passende für den Zustand.
document.addEventListener('click', (event) => {
  const onButton = event.target instanceof Node && action.contains(event.target)
  if (state === 'word') return show('hidden')
  if (!onButton) return
  if (state === 'hidden') {
    if (deck.remaining === 0) return show('empty')
    show('countdown')
    countdown(3)
  } else if (state === 'countdown') {
    clearTimeout(timer)
    show('hidden')
  } else {
    deck.reset()
    show('hidden')
  }
})

show('hidden')

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  void navigator.serviceWorker.register('/sw.js')
}
