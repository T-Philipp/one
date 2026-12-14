/*
 * Abschalt-Service-Worker.
 *
 * Die frühere Gatsby-Version hat unter /sw.js einen Offline-Service-Worker
 * registriert, der die komplette alte App cacht. Browser prüfen diese Datei
 * regelmäßig auf Änderungen: Diese Version löscht alle Caches, meldet sich
 * selbst ab und lädt offene Fenster neu, damit alle die neue Seite bekommen.
 */
self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map((key) => caches.delete(key)))
      await self.registration.unregister()
      const windows = await self.clients.matchAll({ type: 'window' })
      for (const client of windows) client.navigate(client.url)
    })()
  )
})
