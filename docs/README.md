# BhasaHub (Xiao Ao) documentation

Xiao Ao is a Chinese-learning site: HSK courses, a practice studio, HSK 1 mock tests and an admin area. The repository is called BhasaHub. This page gives an overview of the whole system and links to the detailed docs.

Last reviewed against `main` at commit `511fce5` (9 December 2026).

## How the system fits together

| Part | Where it runs | What it does |
|---|---|---|
| Client (`client/`) | Vercel, `https://bhasahub.vercel.app` | React 19 + Vite single-page app. It's also a PWA. `vercel.json` builds it and rewrites every path to `index.html`. |
| API (`server/`) | Render, service `bhasahub-api`, `https://bhasahub.onrender.com` | Express 5 + Mongoose 9. Every route is under `/api`. The free plan sleeps when idle and takes about a minute to wake. |
| Database | MongoDB Atlas (production), local `language-lms` (development) | All accounts, content, progress, attempts, settings and cached voice audio. |
| Media | Cloudinary, folder `bhashahub` | Every uploaded picture, recording and video. The database stores only the Cloudinary URL. |
| Mandarin voice | Azure AI Speech (optional) | Natural female and male voices. Each phrase is generated once and kept in the `ttsaudios` collection. |
| Email | Google SMTP, SMTP, Resend or Brevo | Sign-in codes, password resets, plan-request emails and practice reminders. Set up under **Admin → Email settings** or with environment variables. |
| Push reminders | Web Push (VAPID), plus a GitHub Actions workflow | `.github/workflows/daily-reminders.yml` wakes the API every 30 minutes to send due daily reminders. |
| Static exam assets | `client/public/hsk1/` | Recordings and pictures for the built-in mock tests. They ship with the client. |

The client finds the API through `window.API_BASE_URL`, which is set in `client/index.html`:

- `VITE_API_BASE_URL`, set at build time on Vercel, in production;
- `http://<host>:5001` when the page is served on port 5173 (local development);
- otherwise the same origin, for when one server serves both the site and the API.

## Roles

| Role | Can do |
|---|---|
| Visitor | Home page, pricing, About HSK, the pinyin chart, the privacy pages and Terms of Service |
| Student | Courses and progress according to access, plus the designated free mock test. The full studio and mock catalog require a free week, a plan or an active course subscription. Live-class students get the class recording links on the Recorded sessions calendar. |
| Admin | Every course (including unpublished ones), practice tool and mock test, plus Test Studio (preview and publish papers) and Subscriptions |
| Superadmin | Full administration, including courses, users, payment details, recorded sessions, mock-test editing, email settings, reminders and the audit log |

## Features and where they live

### Access, free week and plans
- The full practice studio and published mock tests are open during a free week, an active plan or an active course subscription. Otherwise the practice pages show a lock panel. One published HSK 1 paper is free to signed-in students. H11226 is the default and a superadmin can change the selection.
- Students request the free week when they sign in. It lasts 7 days, can be used once, and starts when a superadmin approves it.
- Lifetime access costs NPR 5,999 by default. Superadmins can set the one-time price in Payment details. Students pay by bank transfer or merchant QR and upload proof. Existing students retain their remaining [limited access](deprecated-subscription-architecture.md) until expiry or a superadmin-approved upgrade.
- Details: [practice-access.md](practice-access.md).

### Admin notifications
- The superadmin header has a bell that lists everything waiting:
  - plan requests;
  - access requests;
  - student testimonials awaiting approval;
  - unread feedback.
- Each item has a tag, and the tags filter the list. Clicking an item opens the page where it's handled. Plan and access requests open Student access with that list selected, using `?view=plans` or `?view=requests`.
- The list refreshes every 15 seconds. Code: `client/src/components/AdminNotifications.jsx`. The counts are loaded in `App.jsx`.

### Student management
- **Admin → Students** (`/admin/students`, API `/api/students`): create, edit and delete student accounts.
- From there, superadmins can also grant, extend or revoke a student's free week or plan.

### Practice studio
The home page has a public **Explore tone pairs** chart, collapsed by default. The pinyin chart is public as well. The scored tone exercises and the other studio pages require practice access.

| Page | URL | Doc |
|---|---|---|
| Pinyin chart | `/practice/pinyin` | — |
| Public tone-pair explorer | `/practice/tones` | [tone-listening.md](tone-listening.md) |
| Scored tone listening and tone pairs | `/practice/tones/quiz` | [tone-listening.md](tone-listening.md) |
| Character tracing | `/practice/characters` | — |
| Listening | `/practice/listening` | — |
| Sentence builder | `/practice/sentences` | [sentence-builder.md](sentence-builder.md) |
| Measure words | `/practice/measure-words` | [measure-word-practice.md](measure-word-practice.md) |
| Everyday Chinese numbers | `/practice/numbers` | [everyday-chinese-numbers.md](everyday-chinese-numbers.md) |
| Listening dictation | `/practice/dictation` | [listening-dictation.md](listening-dictation.md) |
| Conversations | `/practice/conversations` | HSK 1 and 2 chat-style dialogues. The level switch remembers the last lesson at each level. Line recordings have playback priority. |

New students can take a guided studio tour (`client/src/home/StudioTour.jsx`). It's offered after sign-in and from the footer.

### Mandarin voices
Every learner page plays Mandarin in this order (`client/src/practice/naturalVoice.js`, `useVoiceSource.js` and `useMandarinSpeaker.js`):

1. **The server's AI voice**, when one is set up (`server/utils/tts.js`). MiniMax is used when `MINIMAX_API_KEY` is set, otherwise Azure when `AZURE_SPEECH_KEY` and `AZURE_SPEECH_REGION` are set; `TTS_PROVIDER` can force one. Speaker A is female and B is male. Each clip is made once and saved in the `TtsAudio` collection, so it is only paid for once. MiniMax can also say single pinyin syllables in a chosen tone, which the pinyin chart and the tone quiz use (the tone quiz asks the server by question id, so the tone is never shown in the browser).
2. **Uploaded teacher recordings**, as a backup when the AI voice is off or a clip fails to load.
3. **The browser's own Mandarin voice**, as a last resort: Google's voice in Chrome, or a voice built into the operating system. Some browsers have none, such as Brave or Firefox on Linux.

With the AI voice on, listening dictation offers every sentence, not only recorded ones. Students choose the female or male voice with the switch on each page, and the choice is remembered.

### Live Mandarin speaking practice

The Conversations page offers a separate live speaking mode powered by OpenAI Realtime. Set `OPENAI_API_KEY` in `server/.env` to enable it. The browser asks for microphone access when the student starts, then connects over WebRTC through the authenticated `/api/realtime-practice/session` endpoint. The API key stays on the server. Sessions end after ten minutes, and the browser displays a conversation transcript. This mode uses `gpt-realtime-2.1-mini`; the lesson playback and its existing voice fallback remain available.

### HSK 1 mock tests
- The repo bundles 27 HSK 1 papers. The 4-paper and 18-paper batches are unpublished by default. Superadmins can add papers in **Test Studio**.
- Students find mock tests on the corresponding HSK course page and in `/tests`, with five results per page. The home practice studio links eligible visitors and students to the currently designated free paper.
- **Manage tests** lets staff preview papers and sort by paper number or date added. Superadmins can select the free paper, edit, soft-delete and restore papers, and upload pictures.
- **Print / save result** prints only the score card.
- Details: [hsk1-test-portal.md](hsk1-test-portal.md). To add a paper, follow [adding-hsk-mock-test.md](adding-hsk-mock-test.md). Per-paper notes: [h11226](hsk1-test-portal.md), [h10901](h10901-test-portal.md), [h11221](h11221-test-portal.md), [h11112](h11112-test-portal.md), [H11009–H11552](hsk1-papers-h11009-h11332-h11440-h11552.md), [the 18 papers added 30 Nov 2026](hsk1-papers-batch-2026-11-30.md). Pictures still to redraw with Canva: [worklist](hsk1-batch-2026-11-30-canva-picture-list.md).

### Courses
- HSK courses with lessons, vocabulary, slides and quizzes.
- Course access comes from a course subscription or an active plan.
- Installable course content includes [HSK 1 grammar](hsk1-grammar-course.md) and [HSK 2 vocabulary and grammar](hsk2-grammar-course.md), with 8 vocabulary lessons and 15 grammar modules in HSK 2.
- **My Progress** combines course completion charts, practice activity and results. The daily streak counts a day after one minute of learning. The configurable daily goal defaults to ten minutes.
- **Recorded sessions** (`/recorded-sessions`) gives eligible live-class students each class's VooV recording link on a calendar. Superadmins paste links and choose viewers in `/admin/recorded-sessions`, or a script on the class Mac sends them through the VooV upload API. [How it works](voov-recording-upload-api.md) · [Access and checkout](practice-access.md#what-students-see).

### Public pages
- **Home** (`/`).
- **Pricing** (`/pricing`).
- **About HSK** (`/about-hsk`) has a level explorer and interactive roadmap. **FAQ** lives at `/faq`. **About Xiao Ao** (`/about`) is visible to the public when enabled by a superadmin.
- **Privacy** (`/privacy`), **Cookies & browser storage** (`/cookies`) and **Terms of Service** (`/terms`).

### Contact and footer
- Live-class enquiries go to WhatsApp and Viber links. The number comes from `client/src/components/contactPhone.js`, and `VITE_CONTACT_PHONE` overrides it.
- Every page except sign-in, register and reset password shows the same footer: courses, practice studio, About HSK, pricing plans, live class inquiry, social links, and links to the Privacy Policy, cookies page and Terms of Service.
- On phones, the menu adds Home for everyone, plus Pinyin practice and Live class inquiry for visitors who aren't signed in.

### Sessions and API calls

The client uses `client/src/lib/apiClient.js` for API requests and handles expired sessions centrally. Password changes and resets invalidate older tokens. The browser signs users out after two hours of inactivity, with activity shared across tabs. Admin routes display the not-found page for users without the required role. The API enforces authorization and uses visitor-based rate limits on protected flows.

## Loading screen
- An ink-brush ensō circle with "Loading" and 加载中.
- The first-paint copy and all its styles are in `client/index.html`, so it shows before any JavaScript loads. `client/src/components/InkLoader.jsx` reuses those styles.
- A page shows at most one loader. Pages that wait for server data call `useInitialLoad(loading, message)` from `client/src/navigation/pageLoad.js`. The `PageLoadGate` in each layout keeps the page hidden under the loader until all of its first loads finish, so the requests run together and the page appears complete. It stops waiting after 12 seconds.
- Loads that start after the page is shown, such as tabs, dialogs and retries, keep their own small loading text.
- Pages that don't wait for the server show no loader beyond a brief one while their code downloads. These include home, pricing, About HSK and the pinyin chart. The home page shows placeholder cards while its courses and reviews arrive.

### Reminders
- **Practice reminder emails**, sent by a superadmin: [practice-reminders.md](practice-reminders.md).
- **Daily push reminders**, which each student opts into in the browser. Worker: `server/utils/dailyPush.js`.

### Email
[smtp.md](smtp.md), [email-api.md](email-api.md), [email-verification.md](email-verification.md).

## Running it locally

```sh
bhasahub            # shell function in ~/.bashrc: starts mongod if needed, then the API (5001) and client (5173)
npm test            # server tests (node --test)
npm run build       # client production build
npm run lint        # client lint (oxlint)
npm --prefix client run test:navigation   # Playwright end-to-end tests, with mocked APIs
```

Setting up a new computer: [new-device-migration.md](new-device-migration.md). Copying cloud content into the local database: [local-content-import.md](local-content-import.md).

## Moving hosting or domain

[hosting-and-domain-migration.md](hosting-and-domain-migration.md) is the step-by-step plan for moving the site, API, database and media to a new host and a custom domain.

## Known gaps

- **Synthesized audio needs an available voice.** Numbers and other synthesized prompts rely on a browser Mandarin voice when Azure is unavailable. Single-tone listening uses teacher pinyin recordings, and tone pairs can use uploaded recordings when available.
- **Render's free plan sleeps.** The first request after a quiet period takes about a minute.

## Other docs

- [design-system.md](design-system.md): typography, colours and components.
- [about-pages.md](about-pages.md): editing the About pages and showing or hiding About Xiao Ao.
- [frontend-routing.md](frontend-routing.md): every URL and who can open it.
- [hero-artwork.md](hero-artwork.md): home page artwork.
