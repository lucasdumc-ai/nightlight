After each save point, push it to GitHub.
The AI key comes from getKey().
OpenAI model with “luna” in its name: gpt-5.6-luna.

## How to run

From the project folder, run:

`node server/app.js`

Then open http://localhost:3000.

## What’s done

- Version 1 web MVP is running.
- Daily phone-use goal saves in this browser.
- Focused-work time blocks save in this browser.
- Study-block app choices save in this browser.
- App blocking now has a working browser demo: choose apps, start a focus session, and clicking a selected app shows that it is blocked during the session. It does not control other phone apps yet.
- When Social media is selected and the block is on, the demo shows a pop-up warning for YouTube, Instagram, or TikTok. A normal web app cannot intercept other browser tabs or phone apps.
- A separate `browser-extension/` folder contains a Chrome/Edge extension that shows a YouTube alert when a YouTube tab opens. Load it as an unpacked extension in a regular browser; the Codex in-app browser cannot load extensions.
- The AI helper uses getKey() on the server and keeps the key off the page.
- The AI answers only after the user picks a fear and presses Check.
- The Check button shows “Thinking…” and is disabled while waiting.
- Safety guidance is shown and no emergency bypass is included.
- Saves on this computer only for now.
- Break reminders are the simplest version: they work while the page is open and show an in-page message.
- Daily phone time is a simple self-reported log saved in this browser, showing today and the last seven days.
- The reminder countdown links to a local real-time clock page for the safety plan.

## What’s next

- Show the MVP to a few students and record what is confusing.
- Improve the written entry and short video for the competition.
- Consider the Maybe Later features only after the MVP is tested.

## Vercel

- The page is served from `public/` through `vercel.json`.
- The AI server is the Vercel Function at `api/ai.js`.
- Vercel reads `KEYGEN_URL` and `KEYGEN_TOKEN` from Project Settings → Environment Variables. Add both for Production (and Preview if you use previews), then redeploy.
- No other Vercel setting is required for this project.
- `.env` stays local and ignored. The token and AI key are never in the code or GitHub.

## Maybe Later

- The user can set a timer to stop phone usage automatically.
- The user can receive reminders to take breaks from their phone.
- The user can view total time spent on the phone each day.
- The user can activate a safety feature to confirm timer settings.
- The user can earn rewards for meeting phone usage goals.
- The user can access a real-time page by clicking the timer.
- The user can receive tips for reducing phone dependency.
- The user can set a countdown to prepare for bedtime.
- The user can select urgent contacts that can bypass the block.
- The user can report any issues with the app for support.
- The user can customize how long the app blocks their phone.
- The user can read success stories from other users overcoming phone addiction.
