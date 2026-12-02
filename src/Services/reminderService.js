export const requestNotificationPermission = async () => {
  if (!("Notification" in window)) return "unsupported";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
};

export const showMedicineNotification = async (medicine) => {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const title = "Medicine Reminder";
  const options = {
    body: `It's time to take ${medicine.name}${medicine.dosage ? ` (${medicine.dosage})` : ""}`,
    icon: "/favicon.svg",
    tag: `medicine-${medicine.id}-${medicine.date}-${medicine.time}`,
    renotify: true,
  };

  try {
    const reg = await navigator.serviceWorker?.ready;
    if (reg?.showNotification) {
      await reg.showNotification(title, options);
      return;
    }
  } catch {
    // fall back to window Notification
  }

  new Notification(title, options);
};

export const syncReminderSchedule = async (medicines) => {
  if (!("serviceWorker" in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.ready;
    reg.active?.postMessage({
      type: "SCHEDULE_REMINDERS",
      medicines: medicines.map((m) => ({
        id: m.id,
        name: m.name,
        dosage: m.dosage,
        date: m.date,
        time: m.time,
        taken: m.taken,
      })),
    });
  } catch (error) {
    console.log("Failed to sync reminders:", error);
  }
};
