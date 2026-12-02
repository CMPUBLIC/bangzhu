# Notes

The AI connects through `getKey()` on the server.

Available OpenAI model with “luna”: `gpt-5.6-luna`

## How to run

1. Make sure `.env` contains your MindDo values.
2. Run `node server/server.js`.
3. Open http://127.0.0.1:3000.

Saves on this computer only for now.

## Vercel

- Vercel runs the page from `public/` and the server part from `api/ask.js`.
- `api/ask.js` calls `getKey()` through `server/openai.js`; the page never receives the MindDo token or AI key.
- In Vercel, add these two Environment Variables for the project: `KEYGEN_URL` and `KEYGEN_TOKEN`.
- No other Vercel setting is required: use the project root, with no build command and no output directory.
- Keep the environment variables in Vercel’s settings, not in `.env` or GitHub. `.env` stays ignored for local use.

## Version 1 status

- Built the student-facing 帮助 notebook with three made-up sample notes.
- Added AI organization, important-point summaries, and note questions.
- Added browser-only localStorage saving in `public/storage.js`.
- Added optional dates for notes, shown in the note list and saved in browser storage.
- Kept the OpenAI request in `server/openai.js`; the page never receives the key.
- Added the safety warning, teacher-check language, privacy reminder, and AI instruction brief.

## MVP check

1. Organize class notes — works. Enter a note and select “整理我的笔记”.
2. Summarize important points — works. Enter a note and select “总结重要点”.
3. Add tags to sections — works. Each note line is shown as a separate section; add a tag in that section’s box, then refresh to confirm it stays on that section.
4. Get safe answers to real questions — works through the server. Enter a note and question, then select “提问”; the tested local AI endpoint returned an answer.

## Maybe Later

- The user can review the original notes alongside AI summaries.
- The user can report errors found in AI-generated summaries.
- The user can receive a reminder to check with a teacher before relying on AI.
- The user can access safety guidelines for using the app responsibly.
- The user can ask for help with specific topics in their notes.
- The user can receive polite refusals for off-topic or harmful questions.
- The user can view a list of trusted resources for further learning.
- The user can upload note images while hiding personal information.
- The user can delete their uploaded notes after use for privacy.
- The user can see a log of their interactions with the AI during the session.
- The user can be notified if their data may have been compromised.

## Next

- Test the four MVP flows with a teacher or student.
- Add a real database only after the local workflow is approved.
- Prepare the written entry and short demo video before the competition deadlines.

After each save point, push it to GitHub.
