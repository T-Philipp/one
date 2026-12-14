# One

Zufallspicker theokratischer Begriffe – läuft unter [one.tavra.de](https://one.tavra.de/).

Ein Klick auf **Los** zeigt einen zufälligen Begriff. Gezogen wird wie aus einem gemischten Stapel: Jeder Begriff kommt einmal dran, bevor sich etwas wiederholt.

> **Status:** wird nicht aktiv genutzt oder gepflegt. Die Seite ist bewusst minimal und rein statisch, damit sie ohne Wartung sicher weiterläuft.

## Begriffe ändern

Die Begriffe stehen in [`src/words.json`](src/words.json). Datei bearbeiten (auch direkt auf GitHub), committen – Vercel baut automatisch neu. Erlaubt sind nur Buchstaben inklusive Umlaute, keine Duplikate (prüft der Test).

## Technik

- Vite + TypeScript (Strict), ohne Framework, ohne Laufzeit-Abhängigkeiten
- Keine Datenbank, keine Schlüssel, keine externen Dienste; strikte Content-Security-Policy in `vercel.json`
- `public/sw.js` meldet den Service Worker der früheren Gatsby-Version ab und leert dessen Cache

```sh
npm install
npm run dev     # Entwicklungsserver
npm run check   # Typprüfung, Tests und Produktions-Build
```

## Geschichte

Die erste Version (2020) war eine Gatsby-App mit Firebase/Firestore und einer Seite zum Pflegen der Begriffe. 2026 wurde sie auf diese statische Version umgestellt: Die Datenbank war ohne Anmeldung beschreibbar, und die Abhängigkeiten waren veraltet. Soll die Pflege im Browser je wieder nötig werden, braucht es eine Anmeldung und abgesicherte Schreibrechte.
