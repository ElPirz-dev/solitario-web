// Keeps the whole game on the phone so it opens without internet.
// Godot's own worker stores its two largest files only on the second visit.
// tools/build_web.py fills in the version and the file list.
const CACHE = 'solitario-171ed9941573';
const FILES = ["icon-180.png", "icon-512.png", "index.audio.position.worklet.js", "index.audio.worklet.js", "index.html", "index.js", "index.pck", "index.wasm", "manifest.json"];

self.addEventListener('install', (event) => {
	event.waitUntil(caches.open(CACHE)
		.then((cache) => cache.addAll(FILES.map((name) => new Request(name, { cache: 'no-cache' }))))
		.then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
	event.waitUntil(caches.keys()
		.then((keys) => Promise.all(keys.filter((key) => key.startsWith('solitario-') && key !== CACHE).map((key) => caches.delete(key))))
		.then(() => self.clients.claim()));
});

self.addEventListener('fetch', (event) => {
	if (event.request.method !== 'GET') return;
	const wanted = event.request.mode === 'navigate' ? 'index.html' : event.request;
	event.respondWith(caches.open(CACHE)
		.then((cache) => cache.match(wanted))
		.then((stored) => stored || fetch(event.request)));
});
