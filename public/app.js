import { loadState, saveState, todayKey } from "./storage.js";
import { createBreakReminder } from "./reminders.js";

const state = loadState();
const $ = (selector) => document.querySelector(selector);
const appChoices = ["Short videos", "Games", "Social media", "Streaming"];
const reminder = createBreakReminder({
  onReminder: () => {
    $("#reminderBanner").hidden = false;
    $("#reminderBanner").textContent = "Break time: look away from your phone, stretch, or talk with your family for a few minutes.";
  },
  onTick: (remainingMs) => {
    const status = $("#reminderStatus");
    if (remainingMs === null) {
      status.textContent = "Reminders are off.";
      return;
    }
    const seconds = Math.ceil(remainingMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const rest = String(seconds % 60).padStart(2, "0");
    status.textContent = `Next break reminder in ${minutes}:${rest}. Keep this page open.`;
  },
});

function render() {
  $("#goalMinutes").value = state.dailyGoalMinutes;
  $("#goalSummary").textContent = `${state.dailyGoalMinutes} minutes maximum each day`;
  $("#breakMinutes").value = state.breakReminderMinutes;
  $("#blockList").innerHTML = appChoices.map((app) => `
    <label class="check-row"><input type="checkbox" data-app="${app}" ${state.blockedApps.includes(app) ? "checked" : ""}> ${app}</label>
  `).join("");
  const hasBlockedApps = state.blockedApps.length > 0;
  $("#startBlocking").disabled = !hasBlockedApps || state.appBlockingEnabled;
  $("#stopBlocking").disabled = !state.appBlockingEnabled;
  $("#blockStatus").textContent = state.appBlockingEnabled
    ? `App block is on for: ${state.blockedApps.join(", ")}.`
    : hasBlockedApps ? "App block is off. Start it when your study block begins." : "Choose at least one app first.";
  $("#blockedAppDemo").hidden = !state.appBlockingEnabled;
  $("#blockedAppDemo").innerHTML = state.appBlockingEnabled
    ? `<strong>Try the block:</strong>${state.blockedApps.map((app) => `<button type="button" class="blocked-app" data-blocked-app="${app}">${app}</button>`).join("")}<span id="blockedAppMessage" class="muted" aria-live="polite"></span>`
    : "";
  const socialBlocking = state.appBlockingEnabled && state.blockedApps.includes("Social media");
  $("#socialSiteDemo").hidden = !socialBlocking;
  $("#timeBlocks").innerHTML = state.timeBlocks.map((block) => `
    <div class="time-block"><div><strong>${block.label}</strong><span class="time-range">${block.start}–${block.end}</span></div><button type="button" class="delete-block" data-delete-block="${block.id}">Delete</button></div>
  `).join("") || "<p class=\"muted\">No study blocks yet.</p>";
  const todayMinutes = state.usageMinutesByDate[todayKey()] || 0;
  $("#todayUsage").textContent = `${todayMinutes} minutes today`;
  $("#usageMinutes").value = todayMinutes;
  $("#usageHistory").innerHTML = recentUsageRows();
}

function recentUsageRows() {
  const rows = [];
  for (let offset = 0; offset < 7; offset += 1) {
    const date = new Date();
    date.setDate(date.getDate() - offset);
    const key = date.toLocaleDateString("en-CA");
    const label = offset === 0 ? "Today" : date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
    const minutes = state.usageMinutesByDate[key] || 0;
    rows.push(`<div class="usage-row"><span>${label}</span><strong>${minutes} min</strong></div>`);
  }
  return rows.join("");
}

function persist() {
  saveState(state);
  $("#savedNote").textContent = "Saved on this computer.";
}

$("#goalForm").addEventListener("submit", (event) => {
  event.preventDefault();
  state.dailyGoalMinutes = Math.max(1, Number($("#goalMinutes").value || 1));
  persist();
  render();
});

$("#usageForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const minutes = Math.min(1440, Math.max(0, Number($("#usageMinutes").value || 0)));
  state.usageMinutesByDate[todayKey()] = minutes;
  persist();
  render();
});

$("#reminderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const minutes = Math.min(120, Math.max(1, Number($("#breakMinutes").value || 30)));
  state.breakReminderMinutes = minutes;
  state.breakReminderEnabled = true;
  persist();
  reminder.start(minutes);
  $("#reminderButton").textContent = "Stop reminders";
});

$("#reminderButton").addEventListener("click", (event) => {
  if (!state.breakReminderEnabled) return;
  event.preventDefault();
  state.breakReminderEnabled = false;
  persist();
  reminder.stop();
  $("#reminderButton").textContent = "Start reminders";
});

$("#demoReminder").addEventListener("click", () => reminder.showDemoReminder());

$("#blockList").addEventListener("change", (event) => {
  if (!event.target.matches("[data-app]")) return;
  const app = event.target.dataset.app;
  state.blockedApps = event.target.checked ? [...new Set([...state.blockedApps, app])] : state.blockedApps.filter((item) => item !== app);
  if (state.appBlockingEnabled && !state.blockedApps.length) state.appBlockingEnabled = false;
  persist();
  render();
});

$("#startBlocking").addEventListener("click", () => {
  if (!state.blockedApps.length) return;
  state.appBlockingEnabled = true;
  persist();
  render();
});

$("#stopBlocking").addEventListener("click", () => {
  state.appBlockingEnabled = false;
  persist();
  render();
});

$("#blockedAppDemo").addEventListener("click", (event) => {
  const button = event.target.closest("[data-blocked-app]");
  if (!button || !state.appBlockingEnabled) return;
  $("#blockedAppMessage").textContent = `${button.dataset.blockedApp} is blocked during this focus session. Take a break or keep working.`;
});

$("#socialSiteDemo").addEventListener("click", (event) => {
  const button = event.target.closest("[data-social-site]");
  if (!button || !state.appBlockingEnabled || !state.blockedApps.includes("Social media")) return;
  const site = button.dataset.socialSite;
  $("#siteWarning").textContent = `${site} is blocked during this focus session. Keep working or take a planned break.`;
  $("#siteWarningDialog").showModal();
});

$("#blockForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const label = $("#blockLabel").value.trim();
  const start = $("#blockStart").value;
  const end = $("#blockEnd").value;
  if (!label || !start || !end) return;
  state.timeBlocks.push({ id: crypto.randomUUID(), label, start, end });
  event.target.reset();
  persist();
  render();
});

$("#timeBlocks").addEventListener("click", (event) => {
  const button = event.target.closest("[data-delete-block]");
  if (!button) return;
  state.timeBlocks = state.timeBlocks.filter((block) => block.id !== button.dataset.deleteBlock);
  persist();
  render();
});

$("#fearForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = $("#checkButton");
  const fear = $("#fear").value.trim();
  if (!fear) return;
  button.disabled = true;
  button.textContent = "Thinking…";
  $("#aiResult").textContent = "Thinking…";
  try {
    const response = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fear }) });
    const data = await response.json();
    $("#aiResult").textContent = data.answer || data.error?.message || "Please check the internet and try again.";
  } catch {
    $("#aiResult").textContent = "Please check the internet and try again.";
  } finally {
    button.disabled = false;
    button.textContent = "Check with Night Light";
  }
});

render();
