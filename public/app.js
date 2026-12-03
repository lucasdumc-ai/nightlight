import { loadState, saveState } from "./storage.js";

const state = loadState();
const $ = (selector) => document.querySelector(selector);
const appChoices = ["Short videos", "Games", "Social media", "Streaming"];

function render() {
  $("#goalMinutes").value = state.dailyGoalMinutes;
  $("#goalSummary").textContent = `${state.dailyGoalMinutes} minutes maximum each day`;
  $("#blockList").innerHTML = appChoices.map((app) => `
    <label class="check-row"><input type="checkbox" data-app="${app}" ${state.blockedApps.includes(app) ? "checked" : ""}> ${app}</label>
  `).join("");
  $("#timeBlocks").innerHTML = state.timeBlocks.map((block) => `
    <div class="time-block"><strong>${block.label}</strong><span>${block.start}–${block.end}</span></div>
  `).join("") || "<p class=\"muted\">No study blocks yet.</p>";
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

$("#blockList").addEventListener("change", (event) => {
  if (!event.target.matches("[data-app]")) return;
  const app = event.target.dataset.app;
  state.blockedApps = event.target.checked ? [...new Set([...state.blockedApps, app])] : state.blockedApps.filter((item) => item !== app);
  persist();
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
