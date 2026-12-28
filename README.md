# Decision Making And Problem Solving (ELGP 2026, Workshop 1)
HealthRecon Connect L&D · Self-paced course for Specialists and Senior Specialists preparing for the ATL role · About 70 minutes

## What Learners Get
- Sign-in with Full Name, Employee ID and HRC Email.
- 11 modules in the menu, 7 voiced clips, and solo versions of every activity from the live workshop.
- Each page unlocks the next. Clips, activities and three written answers must be finished before moving on.
- If they leave the screen, the course pauses and blurs.
- Knowledge check: 10 questions, 80% to pass, 2 attempts.
- Final page: congratulations, scores, total time spent, and a results file with their written answers and commitment.

## How The Knowledge Check Works
- Every wrong option has its own feedback, so learners see why their choice falls short.
- After a failed first attempt, the best answers stay hidden and the options change order. They appear once the learner passes or uses both attempts.
- In the tracker, answer letters (A to D) follow the order in `dmps-course-data.js`, not the order the learner saw.

## Put It Online
1. Unzip this folder.
2. Upload everything inside it, including `assets`, the same way you uploaded your other courses (Cloudflare or GitHub Pages).
3. Open the link and check that the Welcome page shows the HRC logo.

## Connect Google Sheets
Until this is done, progress saves only on each learner's own computer.
1. Create a new Google Sheet called `ELGP Problem Solving Tracker`. Do not reuse another course's sheet.
2. Select **Extensions > Apps Script**. Delete what's there, paste everything from `apps-script/Code.gs`, and save.
3. Select **Deploy > New deployment > Web app**. Execute as **Me**. Who has access: **Anyone**. Deploy and authorize.
4. Copy the URL ending in `/exec`.
5. Open `dmps-course-data.js`, find `sheetUrl: ''` near the top, and paste the URL between the quotes. Upload the changed file.

## Voices
All 7 clips are in `assets/audio` (ElevenLabs, Eleven v4), with American voices only: Narrator = Matilda, Meera = Jessica, Ravi = Chris, Karen = Sarah. Captions follow each line using `assets/audio/manifest.json`. To redo a clip, use the script in `recording-sheet.html`, keep the same file name, and ask Claude to update its timings.

## The Fishbone Whiteboard
The Fishbone clip is drawn live by `board.js`, not a video file. Every word, bone and arrow has a start and end second that matches `av-dm-fish.mp3`. If you change that audio, ask Claude to re-time the drawing. The handwriting is EMS Tech by Sheldon B. Michaels (SIL Open Font License).

## Where To Edit
- All words, questions, feedback and the pass mark: `dmps-course-data.js`
- Layout and behaviour: `index.html`

## Font Licence
Proxima Nova is a commercial font. Make sure HRC's licence covers web use before publishing publicly.
