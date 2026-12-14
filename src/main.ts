import './style.css'
import words from './words.json'
import { createDeck } from './pick'

const output = document.getElementById('word')
const button = document.getElementById('go')
if (!output || !button) throw new Error('Markup unvollständig')

const next = createDeck(words)

button.addEventListener('click', () => {
  output.textContent = next()
  output.classList.remove('is-new')
  // Reflow erzwingen, damit die kleine Einblend-Animation jedes Mal läuft.
  void output.offsetWidth
  output.classList.add('is-new')
})
