# IndieIU – Progress

Unofficial student-run portal for Indira University students (Generative AI mini project).

## Step 1 – App shell  ✅ DONE
- [x] Folder structure: `index.html`, `style.css`, `app.js`, `data/`
- [x] Dark-first theme (near-black) with light mode, blue accent `#2563eb`, Outfit font
- [x] Sidebar with logo
  - [x] WORKSPACE: Home, Study Materials, Academics, Faculty Directory
  - [x] EXPLORE: Attendance, Outlets, Campus Life
  - [x] Bottom: Settings, Emergency
- [x] Top bar: breadcrumb, red Emergency button, search box (Ctrl+K), theme toggle
- [x] Working navigation (URL hash routing, active link highlight, breadcrumb updates)
- [x] Placeholder content for every page
- [x] Theme toggle saved in `localStorage` (no flash on reload)
- [x] Emergency modal with one-tap call buttons (`tel:` links), loaded from `data/emergency.js`
- [x] Search box finds pages by name/keywords
- [x] Responsive: sidebar becomes a bottom tab bar on mobile

## Step 2 – Home page  ✅ DONE
- [x] Greeting hero: Good morning / afternoon / evening from the real time, name asked once and saved (`localStorage`), date chip, weather chip (placeholder), decorative gradient + icon
- [x] Announcement strip loaded from `data/announcements.json` (shows the first entry)
- [x] Quick access: 6 icon tiles (PYQs & Notes, LMS, CGPA Planner, Attendance, Faculty, All Tools)
- [x] Study space: focus timer with 25 / 50 min, Start, Pause, Reset and a "time's up" message (keeps running if you change pages)
- [x] Year cards (1st to 4th) with different tint colours, linking to Study Materials
- [x] Campus Outlets banner with Browse button
- [x] Task planner: add, tick off, delete, "N to do" counter, saved in `localStorage`
- [x] Today on campus: upcoming academic dates (day + month badges) from `data/calendar.json`
- [x] Responsive: sections stack on mobile; hover effects and smooth transitions
- [x] New placeholder page "All Tools" (opened from the tile; not in the sidebar)
- [x] New data files: `data/announcements.json`, `data/calendar.json`

## Step 3 – Emergency page + improved modal  ✅ DONE
- [x] `data/emergency.js` (was a .json file) rebuilt: categories + 16 contacts (national numbers 112, 108, 100, 101, 1091, 1098 plus the local numbers from `Genai.xlsx`)
- [x] Emergency page (`#/emergency`), opened from the sidebar and from "View all contacts" in the pop-up
  - [x] Red "In danger? Call 112 now" banner with a big call button (works instantly, needs no data)
  - [x] Category pills: All, National, Hospitals, Police, Campus, Pharmacy, Women and Child
  - [x] Search by name, "Sort by distance" toggle
  - [x] Contact cards: name, category tag, distance, 24x7 badge, address, Call, Directions (new tab), Copy number with "Copied!"
  - [x] "Last updated" note and "Always verify numbers" disclaimer
  - [x] Placeholder contacts show a switched-off Call button (nobody can dial 0000000000)
- [x] Emergency pop-up: top 5 contacts as large call buttons, "View all contacts" link
  - [x] Closes with the X, a click on the backdrop, and Escape
  - [x] Focus trap (Tab loops inside), page behind is inert and does not scroll
- [x] Red accents with separate dark and light theme colours

## Step 3b – Fixes + Faculty + Official links  ✅ DONE
- [x] Emergency data moved to `data/emergency.js` so the full list shows even when `index.html` is double-clicked
- [x] Faculty Directory page: 6 faculty from the Excel sheet (Dean and HOD first), search by name or subject
  - [x] Call and Email buttons are switched off ("not added") until you fill `phone` / `email` in `data/faculty.js`
- [x] Official university links (UMS, LMS, Library) on the Study Materials page, from `data/links.js`

## Step 4 – Subjects + Timetable  ✅ DONE
- [x] `data/subjects.json`: the 10 subjects (id, name, type theory/lab/activity, unique colour, short name)
- [x] Timetable page (`#/timetable`), added to the sidebar under WORKSPACE (after Academics) and as a 7th Quick Access tile on Home
- [x] "Today" card: today's classes in order, current class marked "Now", otherwise the next one marked "Next"; refreshes every 30 seconds
- [x] Weekly grid (Mon to Sat as columns, time slots as rows); each filled cell shows subject, subject colour and a Theory / Lab / Activity badge
- [x] Edit mode: tap a cell to pick a subject (plus optional room and teacher) or clear it; add, remove and re-time slots
- [x] 2-slot classes (2-hour labs): stretch over 2 rows, counted as 2 slots / 2 hours in the summaries
- [x] Saved in `localStorage`; default loaded from `data/timetable.json` (placeholder 9:00 to 16:00 slots, no classes) when nothing is saved
- [x] "Reset to default" with confirmation, "Export / Import" as a `.json` file (imports are checked and cleaned)
- [x] One-day view with day tabs below 1180px wide (phones and small tablets), because the 6-column grid needs about 860px
- [x] Dark and light themes: subject colours are mixed into the card colour so text stays readable

## Step 5 – Attendance  ✅ DONE
- [x] No subject setup: the 10 subjects come from `data/subjects.json`, so each starts with an attendance card at 0/0
- [x] "Today's classes": today's classes from the Timetable, each with Present / Absent / No class (cancelled is never counted); status shown, can be changed or cleared
- [x] No double counting: marks are stored by date + slot, so marking the same class twice just updates it
- [x] "Mark a past day": date picker (up to today) using that weekday's timetable
- [x] "Holiday" button: marks a whole day as no classes (and can be removed again)
- [x] Overall summary: % and attended / held, colour-coded (green at or above target, amber within 10 points below, red lower)
- [x] Subject cards: attended / total, %, progress bar with a target tick, and a smart message ("You can miss X more..." / "Attend the next X classes in a row...")
- [x] Target slider (60 to 90, default 75) updates every calculation
- [x] Manual correction buttons per subject (Attended -1 / +1, Missed -1 / +1) and "Reset all" with confirmation
- [x] History: recent marks and holidays by date, each with Undo
- [x] A lab that spans 2 slots counts as 2 classes
- [x] Saved in `localStorage`; the page says "Your data is stored only on this device."
- [x] The bunk formulas are explained in a code comment at the top of the Attendance section in `app.js`

## Step 5b – Sign in with Firebase  ✅ DONE (needs your Firebase settings)
- [x] Sign in page (`#/signin`), opened from the new Sign in button in the top bar (becomes your initial once signed in)
  - [x] Email + password sign in, Create account (with optional name and a verification email), Continue with Google, Forgot password
  - [x] Show / hide password, validation, clear error messages for Firebase error codes, buttons switch off while waiting
  - [x] Account view: name, email, verified badge, Resend verification, Sign out
- [x] `firebase-config.js` (your project settings go here) and `auth.js` (the only file that talks to Firebase, Firebase SDK 13.1.0 from Google's CDN)
- [x] Signing in is optional; the rest of the app works without it. Attendance and timetable are still stored only on the device

### Firebase setup checklist (do this once)
- [ ] Create a project at console.firebase.google.com and add a Web app (the `</>` icon)
- [ ] Paste the `firebaseConfig` values into `firebase-config.js`
- [ ] Authentication > Sign-in method: turn ON Email/Password and Google
- [ ] Authentication > Settings > Authorized domains: add `YOUR-NAME.github.io` (and `127.0.0.1` if you test with Live Server)
- [ ] Upload `auth.js` and `firebase-config.js` to the repo root (next to `index.html`) and the updated `index.html`, `app.js`, `style.css`
- [ ] Test on the live site: create an account, sign out, sign in, Google, forgot password

## Pending (build in this order)
- [ ] Step 6 – Study Materials (notes, PYQs, official LMS links from JSON)
- [ ] Step 7 – Academics (exam schedule, results / SGPA calculator)
- [ ] Step 8 – Campus Life (nearby PGs/hostels with warden contacts, clubs)
- [ ] Step 9 – Outlets (food outlets with timings)
- [ ] Step 10 – Full task planner page (Home already has a simple one)
- [ ] Step 11 – Settings page (branch, semester, clear data)
- [ ] Step 12 – Polish: real favicon, accessibility pass, deploy (GitHub Pages / Netlify)

## Things to fix before real use
- [ ] Connect Firebase (see the setup checklist above); until then the Sign in page shows setup steps
- [ ] Decide what an account is FOR (for example syncing attendance and the timetable across devices with Firestore). Right now signing in does not change any data
- [ ] Set the real class time slots (the 9:00 to 16:00 slots in `data/timetable.json` are placeholders) and optionally pre-fill the default timetable
- [ ] Add phone numbers and emails for the 6 faculty in `data/faculty.js`
- [ ] Replace the 2 **placeholder** entries in `data/emergency.js` (Campus security desk, Pharmacy) with real numbers
- [ ] Verify the Excel numbers flagged with a note in `emergency.js` (Aditya Birla '653', Wakad & Hinjewadi Police '/ 30', unnamed police station)
- [ ] Add full addresses, distances and exact map links to the local contacts (the Excel sheet only had names and numbers)
- [ ] Confirm which contacts are open 24x7 (only the national numbers are marked so)
- [ ] Verify all contact details with the university
- [ ] Replace the SAMPLE dates in `data/calendar.json` and the sample announcement in `data/announcements.json` with real ones
- [ ] Add real weather to the Home hero chip (needs a weather API)
- [ ] Add a clear "unofficial, not affiliated with Indira University" note in the footer/Settings

## Note: why the emergency data is a .js file
Browsers block `fetch()` of `.json` files when you double-click `index.html`, so the contacts would not show. `data/emergency.js` is loaded with a normal `<script>` tag, so it works either way. (`announcements.json` and `calendar.json` still use `fetch` and fall back to built-in sample text when opened by double-clicking.)

## How to run
Double-click `index.html`, or for the best results use the VS Code **Live Server** extension
(or run `python -m http.server` in this folder and open http://localhost:8000).
