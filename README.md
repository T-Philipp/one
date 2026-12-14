# One

Begriffe ziehen für eine Raterunde nach dem Prinzip von „Just One“ – mit unseren eigenen, theokratischen Begriffen. Läuft unter [one.tavra.de](https://one.tavra.de/), lässt sich auf den Homescreen legen und funktioniert offline.

## So wird gespielt

1. Wer raten muss, tippt **Begriff ziehen** und dreht das Handy mit dem Display nach außen.
2. Nach 3 Sekunden erscheint der Begriff für die Runde (auf Android mit kurzem Vibrieren).
3. Die anderen schreiben ihre Hinweise auf ihre Tafeln – wie genau, entscheidet die Runde.
4. Nach dem Raten irgendwo auf den Bildschirm tippen: Der Begriff ist sofort wieder verdeckt.

Gezogen wird wie aus einem gemischten Stapel: Jeder Begriff kommt einmal dran. Ist der Stapel durch, wird neu gemischt.

> Bewusst minimal: keine Runden, keine Punkte, keine Einstellungen, rein statisch.

## Begriffe ändern

Die Begriffe stehen in [`src/words.json`](src/words.json). Datei bearbeiten (auch direkt auf GitHub), committen – Vercel baut automatisch neu. Erlaubt sind nur Buchstaben inklusive Umlaute, keine Duplikate (prüft der Test).

## Technik

- Vite + TypeScript (Strict), ohne Framework, ohne Laufzeit-Abhängigkeiten
- Keine Datenbank, keine Schlüssel, keine externen Dienste; strikte Content-Security-Policy in `vercel.json`
- `public/sw.js` speichert die Seite für den Offline-Betrieb; online wird immer frisch geladen
- Hell- und Dunkelmodus folgen der Systemeinstellung

```sh
npm install
npm run dev     # Entwicklungsserver
npm run check   # Typprüfung, Tests und Produktions-Build
```

## Geschichte

Die erste Version (2020) war eine Gatsby-App mit Firebase/Firestore und einer Seite zum Pflegen der Begriffe. 2026 wurde sie auf diese statische Version umgestellt: Die Datenbank war ohne Anmeldung beschreibbar, und die Abhängigkeiten waren veraltet. Soll die Pflege im Browser je wieder nötig werden, braucht es eine Anmeldung und abgesicherte Schreibrechte.
