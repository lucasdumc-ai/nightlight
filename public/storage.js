const STORAGE_KEY = "night-light-state-v1";

function dateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

const sampleDate = new Date();
sampleDate.setDate(sampleDate.getDate() - 1);

const starterState = {
  dailyGoalMinutes: 120,
  timeBlocks: [
    { id: "sample-1", label: "Homework", start: "16:00", end: "17:00" },
  ],
  blockedApps: ["Short videos", "Games"],
  appBlockingEnabled: false,
  breakReminderMinutes: 30,
  breakReminderEnabled: false,
  usageMinutesByDate: {
    [dateKey(sampleDate)]: 45,
  },
};

export function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...starterState, ...JSON.parse(saved) } : structuredClone(starterState);
  } catch {
    return structuredClone(starterState);
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function todayKey() {
  return dateKey();
}
