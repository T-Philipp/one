/*
 * Offline-Unterstützung: Seite online immer frisch holen, offline aus dem
 * Cache. Beim Installieren landen die Startseite und alle ihre Dateien im
 * Cache, damit One auch beim ersten Spielen ohne Netz funktioniert.
 */
const CACHE = 'one-v1'

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE)
      const res = await fetch('/', { cache: 'no-cache' })
      const html = await res.clone().text()
      const assets = html.match(/\/assets\/[^"']+/g) ?? []
      await cache.put('/', res)
      await cache.addAll([...new Set(assets), '/manifest.webmanifest'])
      await self.skipWaiting()
    })()
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key !== CACHE) await caches.delete(key)
      }
      await self.clients.claim()
    })()
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (
    request.method !== 'GET' ||
    new URL(request.url).origin !== location.origin
  )
    return
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      const key = request.mode === 'navigate' ? '/' : request
      try {
        const res = await fetch(request)
        if (res.ok) await cache.put(key, res.clone())
        return res
      } catch {
        return (await cache.match(key)) ?? Response.error()
      }
    })()
  )
})
