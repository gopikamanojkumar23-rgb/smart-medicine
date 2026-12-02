self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

const timers = new Map();

function clearTimers() {
  for (const id of timers.values()) clearTimeout(id);
  timers.clear();
}

async function showReminder(medicine) {
  const title = "Medicine Reminder";
  const body = `It's time to take ${medicine.name}${medicine.dosage ? ` (${medicine.dosage})` : ""}`;
  await self.registration.showNotification(title, {
    body,
    icon: "/favicon.svg",
    badge: "/favicon.svg",
    tag: `medicine-${medicine.id}-${medicine.date}-${medicine.time}`,
    renotify: true,
    data: { url: "/dashboard" },
  });
}

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "SCHEDULE_REMINDERS") {
    clearTimers();
    const medicines = Array.isArray(data.medicines) ? data.medicines : [];
    const now = Date.now();
    medicines.forEach((medicine) => {
      if (!medicine || !medicine.date || !medicine.time || medicine.taken) return;
      const when = new Date(`${medicine.date}T${medicine.time}:00`).getTime();
      const delay = when - now;
      if (delay > 0 && delay <= 24 * 60 * 60 * 1000) {
        const id = setTimeout(() => {
          showReminder(medicine);
          timers.delete(medicine.id + medicine.date + medicine.time);
        }, delay);
        timers.set(medicine.id + medicine.date + medicine.time, id);
      }
    });
  }
  if (data.type === "SHOW_NOTIFICATION") {
    event.waitUntil(showReminder(data.medicine || {}));
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) return client.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(event.notification.data?.url || "/");
    })
  );
});
