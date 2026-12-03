export function createBreakReminder({ onReminder, onTick }) {
  let intervalId = null;
  let nextReminderAt = null;

  function stop() {
    if (intervalId) clearInterval(intervalId);
    intervalId = null;
    nextReminderAt = null;
    onTick(null);
  }

  function start(minutes) {
    stop();
    nextReminderAt = Date.now() + minutes * 60 * 1000;
    onTick(nextReminderAt - Date.now());
    intervalId = setInterval(() => {
      const remaining = nextReminderAt - Date.now();
      if (remaining <= 0) {
        onReminder();
        nextReminderAt = Date.now() + minutes * 60 * 1000;
      }
      onTick(Math.max(0, nextReminderAt - Date.now()));
    }, 1000);
  }

  function showDemoReminder() {
    onReminder();
  }

  return { start, stop, showDemoReminder };
}
