const fs = require("node:fs");
const path = require("node:path");
const { getKey } = require("./keygen");

const MODEL = "gpt-5.6-luna";
const BRIEF_PATH = path.join(__dirname, "..", "BRIEF.md");

function getInstructions() {
  const brief = fs.readFileSync(BRIEF_PATH, "utf8");
  const start = brief.indexOf("## My AI’s instructions");
  const end = brief.indexOf("## Version 1 build decisions");
  return (start >= 0 ? brief.slice(start, end >= 0 ? end : undefined) : brief).trim();
}

async function askAI(fear) {
  const key = await getKey();
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: MODEL,
      instructions: getInstructions(),
      input: `The user picked this fear: ${fear}. Answer in the requested simple, clean style. Say what will happen, then why.`,
      max_output_tokens: 250,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data?.error?.message || "The AI could not answer right now.");
    error.userMessage = "The AI could not answer right now. Please check the internet and try again.";
    throw error;
  }

  return data.output_text || data.output?.flatMap((item) => item.content || []).map((item) => item.text).filter(Boolean).join("\n") || "The AI did not return an answer.";
}

module.exports = { askAI };
