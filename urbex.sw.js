
/* Service worker Firebase — Bouffeurs d'urbex */

self.addEventListener("notificationclick", event => {
  event.notification.close();

  const url = new URL("./", self.location.origin + "/urbex/");

  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({
      type: "window",
      includeUncontrolled: true
    });

    for (const client of windows) {
      if (client.url.startsWith(self.location.origin + "/urbex/")) {
        await client.focus();
        return;
      }
    }

    return self.clients.openWindow(url.href);
  })());
});

importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAsXPl9GqNXYCPbSnVddluXEi8q0VTvtnA",
  authDomain: "bouffeursite.firebaseapp.com",
  projectId: "bouffeursite",
  storageBucket: "bouffeursite.firebasestorage.app",
  messagingSenderId: "667898155426",
  appId: "1:667898155426:web:8fb855877b6580f554e2fb"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(payload => {
  if (payload.notification) return;

  const data = payload.data || {};

  return self.registration.showNotification(
    data.title || "Bouffeurs d'urbex",
    {
      body: data.body || "Tu as une nouvelle notification.",
      icon: "./icons/icon-192.png",
      badge: "./icons/icon-192.png",
      data: { url: data.url || "./" }
    }
  );
});
