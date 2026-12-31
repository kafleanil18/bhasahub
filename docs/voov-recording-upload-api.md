# Recorded sessions and the VooV upload API

Live classes run on a paid VooV Meeting account. VooV keeps the cloud recordings, so Xiao Ao stores
only each recording's **share link** (and its passcode, if it has one).

## What students see

*Recorded sessions* (`/recorded-sessions`) is open to students in live classes (see
`server/utils/liveClassAccess.js`). The calendar marks days with recordings; there is **one
recording per class day** (the server refuses a second one for the same day).

The page has two views, with no scrolling between them:

1. **Calendar view** (the page opens here). It shows the month of the latest recording. Marked
   days are tinted, and **only they respond to a click**; a day without a recording does nothing.
   *Today* moves to this month and opens today's video only if there is one.
2. **Watching view.** Clicking a marked day opens its video across most of the page, and the
   calendar shrinks to a small month card on the right (above the video, on the right, on phones).
   Clicking that card, pressing **Esc** or using the browser's Back button closes the video and
   brings the full calendar back. `?date=YYYY-MM-DD` opens that day's video directly, if it has one.
   **Refresh video** (top right of the video) reloads only the player, for when Tencent's page
   gets stuck; it doesn't reload the page or the recordings list.

The recording **plays inside Xiao Ao**:

- **Tencent Meeting / VooV links** (`meeting.tencent.com/crm/…`, `voovmeeting.com/…`) embed
  Tencent's own recording page, which allows embedding. It has the video, timeline and AI
  minutes, and Tencent keeps and streams the video. The player is tall (about 80% of the
  screen) to fit that page.
  **On phones** Tencent serves a phone layout that shrinks into a corner when embedded (tested on
  iPhone and Android emulation, 31 Dec 2026), so phones get a large **Play recording** button
  that opens Tencent's own player instead (`isPhoneBrowser()` in `recordingMedia.js`). iPads get
  Tencent's computer layout and play embedded.
- **YouTube, Vimeo and Google Drive** links play in a 16:9 player; direct `.mp4`/`.webm` files
  play in the browser's own player. Any other link shows **Open recording** instead.
- The passcode (if saved) shows above the player with **Copy**, and **Not playing? Open in a new
  tab** and **Copy link** stay under it as a fallback.

The embed rules are in `recordingEmbed()` in `client/src/recordings/recordingMedia.js`. We embed
Tencent's page rather than its video file because the file links are signed and expire.

Below the calendar, *Recent recordings* lists the latest five, each with a **Watch** button.
Icons on this page (play, open in new tab, calendar) are SVG line icons in `recordingIcons.jsx`
that draw in the theme's colour, not emoji.

**New-recording highlight.** When recordings were added since the student last opened the page,
the header's *Recorded sessions* link glows (flag yellow in light mode, gold in dark mode) with a
"New" or "2 new" badge. On narrow screens, where the link is inside the menu, the menu button also
gets a dot. Opening the page clears it (`POST /api/recorded-sessions/seen` saves
`User.recordingsSeenAt`). `GET /api/recorded-sessions/access` returns the count as `unseen`, and
the app checks again when the student comes back to the tab (at most every two minutes). A
recording counts as new by when it was added, so changing who can watch an old one does not light
it up again.

A student sees a recording when they are in live classes **and** either:

- its audience is **All live-class students** (`audience: 'live-class'`), or
- its audience is **Only students I choose** (`audience: 'selected'`) and they are ticked.

## Method 1: paste the link (superadmin)

Admin › **Recorded sessions** (`/admin/recorded-sessions`, superadmin only):

1. In VooV, open **Recordings**, choose the cloud recording, click **Share** and copy the link
   (and the passcode, if the share has one).
2. Click the class day on the calendar, or **Add recording**.
3. Paste the link, add the passcode, title and date, choose who can watch, then **Save recording**.

New recordings default to **All live-class students**. Any HTTPS link is accepted here, so
YouTube or Google Drive links work too.

## Method 2: automatic upload from the class Mac (prepared, not finished)

The server side is ready. Still to do: the Mac watcher that notices a new VooV cloud recording
and runs the upload script.

### 1. Make the upload key

On Admin › Recorded sessions › **Automatic uploads from VooV**, click **Make upload key**. The
key (`xa_rec_…`) is shown **once**; only its SHA-256 hash is stored. **Make a new key**
replaces it (the old one stops working at once). **Turn off** removes it. The panel shows when
the key was last used, and the full **Upload address**.

The key can do one thing only: add VooV recording links. It cannot read student data or
sign in.

### 2. Store it on the Mac

```sh
security add-generic-password -a "$USER" -s xiaoao-recording-upload -w 'xa_rec_…'
export XIAOAO_API=https://<api host>     # the start of the Upload address shown on the admin page
```

### 3. Send a recording

```sh
scripts/voov-recording-upload/xiaoao-upload-recording.sh --check      # tests the key
scripts/voov-recording-upload/xiaoao-upload-recording.sh \
  "https://voovmeeting.com/v2/cloud-record/share?id=…" \
  --title "HSK 1 · Lesson 4" --date 2026-12-30 --passcode 1234 --id <VooV record id>
```

Exit codes: `0` saved (or already there), `1` refused or failed, `2` usage or setup problem,
`3` key refused (replaced or turned off), `4` that day already has a recording. curl retries network failures and temporary server errors (5xx, 429) up to three times.

### API reference

`POST /api/recorded-sessions/ingest`, header `Authorization: Bearer xa_rec_…`, JSON body:

| Field | Required | Notes |
|---|---|---|
| `videoUrl` | yes | HTTPS link on `voovmeeting.com` or `meeting.tencent.com` (or a subdomain). Nothing else is accepted. |
| `sessionDate` | no | `YYYY-MM-DD`. Defaults to today in Asia/Kathmandu. |
| `title` | no | Up to 160 characters. Defaults to `Live class – <date>`. |
| `passcode` | no | Up to 64 characters. |
| `description` | no | Up to 3,000 characters. |
| `externalId` | no | The watcher's id for the recording (e.g. VooV's record id), up to 200 characters. |

Responses:

- `201 { created: true, session }`: added, with `audience: 'live-class'` and `source: 'api'`,
  credited to the superadmin who made the key.
- `200 { created: false, session }`: the same `externalId` or link was already uploaded, so
  retries are safe.
- `400 { error }`: bad input.
- `409 { error, code: 'DAY_TAKEN' }`: that class day already has a different recording (one per day).
- `401`: missing, wrong, replaced or revoked key.
- `429`: more than 60 requests in 15 minutes.

`GET /api/recorded-sessions/ingest/ping` checks the key and returns today's class date.

Uploads show a **VooV upload** tag on the admin page and can be edited or removed like any
other recording, for example to change the audience or fix the title. Each upload and key
change is in the audit log.

### Ideas for the watcher (later)

- VooV's desktop app or its recording-finished email can supply the share link. Pass VooV's
  record id as `--id` so repeats are harmless.
- Run it from `launchd`. Keep the key in the Keychain, not in a plist or script.
