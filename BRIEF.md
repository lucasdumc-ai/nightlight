# Project brief: night light

## The competition

- I’m entering the Presidential SI Challenge (Standard Track), a national K–12 competition. My age group: Elementary (grades K–5)
- Judges score only a written entry (a PDF of up to 10 pages) and a video of up to 4 minutes. They reward a clear understanding of the problem and a sensible use of AI.
- My deadlines: December 18, 2026, 5:00 pm Eastern. December 23, 2026, 5:00 pm Eastern

## The problem

- People in the world struggle with stopping to use their phones because people get bad bed time and they do bad at school.
- Impact area: Something else
- Why it matters (impact): they will have better bed times, spend more time with family, do better in school.
- Evidence it’s real: Sleep and phone use can be connected to school performance.

A study of 1,257 students ages 12–18 found that 71% experienced daytime sleepiness, and 41% had failing grades under the study’s definition. The researchers also found that greater use of mobile devices was connected with lower academic performance.

Website: PubMed Central, part of the U.S. National Institutes of Health

- What people told me: they don't know what time it is like: they watch and 2 hours passed with them thinking they just watched for a little bit.

## My solution

- My AI’s job: My AI helps by stopping the person from using their phones, which works better than setting a time limit because the person can ignore the limit and keep on using their phones.
- Tools that already exist, and how mine is different: Forest, Freedom. Mine won't let people ignore the time limit.
- Safety plan: wrong timer-clicking on the timer sends you to a real time page.
- Emergency pass not working—everything you click gives you an emergency pass.

## My MVP features (build these first, in this order)

1. The user can set a daily goal for minimal phone usage.
2. The user can create custom time blocks for focused work periods.
3. The user can choose specific apps to block during study time.
4. The AI gives correct, safe answers to real questions.

## Maybe later (not yet)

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

## My AI’s instructions

- When it answers: the user picks a fear and presses check.
- Its job: stop people from using their phone for too long.
- Who it talks to and how to sound: teen, simple clean words.
- Facts it must use: Outcomes Among US Teenagers.
- Rules it must follow: never get the time mixed up.
- How to answer: sort and easy, what will happen, then why.

## Version 1 build decisions

- Platform: a simple web app that runs on this computer.
- Save data in the browser with localStorage for now, using made-up sample items only.
- Keep browser saving in one small file so it can be replaced by a real database later.
- Keep the AI key on the local server. Never send the key or token to the page.
- The server gets the key only from getKey() and sends the AI instructions above with every AI request.
- The AI is asked only when the user picks a fear and presses Check.
- While the AI is working, show “Thinking…” and disable the Check button.
- If AI fails, show a friendly message asking the user to check the internet.
- Keep the MVP focused on the four MVP features and leave Maybe Later features out.
