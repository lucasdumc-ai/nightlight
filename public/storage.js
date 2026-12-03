const STORAGE_KEY = "night-light-state-v1";

const starterState = {
  dailyGoalMinutes: 120,
  timeBlocks: [
    { id: "sample-1", label: "Homework", start: "16:00", end: "17:00" },
  ],
  blockedApps: ["Short videos", "Games"],
  breakReminderMinutes: 30,
  breakReminderEnabled: false,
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
