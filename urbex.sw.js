importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAsXPlG9qNXYCPbSnVddluXEi8q0VTvtnA",
  authDomain: "bouffeursite.firebaseapp.com",
  projectId: "bouffeursite",
  storageBucket: "bouffeursite.firebasestorage.app",
  messagingSenderId: "667898155426",
  appId: "1:667898155426:web:8fb855877b6580f554e2fb"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || payload.data?.title || "Bouffeurs d'urbex";
  const options = {
    body: payload.notification?.body || payload.data?.body || "Nouvelle activité dans le groupe",
    icon: "./icons/icon-192.png",
    badge: "./icons/icon-192.png",
    data: { url: payload.data?.url || "./index.html" }
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("./index.html");
    })
  );
});
