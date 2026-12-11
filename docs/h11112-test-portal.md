# HSK 1 · H11112

H11112 uses the shared authenticated HSK 1 portal, the same way as H11221. It has eight parts of five questions (20 listening, 20 reading), worked examples, pinyin, server grading, answer explanations and private attempt history. It opens at `/tests/h11112`.

**Status: live.** The bundled file still sets `publishedByDefault: false`, but the paper was published from **Test Studio** in November 2026, once all its pictures were in. It's open to students with approved access.

## Sources

All four files were supplied by the user in `mock_test_pdf/`. They aren't committed and aren't served to students.

| File | SHA-256 |
|---|---|
| `H11112试题.pdf` (10 pages, question booklet) | `da97c4c7932ce4f16d80a32141d9eb98171bc3a7a68f9623499cd1e8692af7eb` |
| `H11112答案.pdf` (answer key) | `2d4384023ad66339e6daaaa0a2cc1e5036d14744c36aee59c5f2b1e903ef9350` |
| `H11112听力文本.pdf` (listening script) | `65308a05eb18dbdd432c2f450f7fd4830adc6b3a395543556c9ed978c710ea52` |
| `HSK1 - H11112.mp3` (recording) | `abb0680e126b15589a87e8108bc39f3870ffaf017c4626d73fdc93dc991c0478` |

- Questions and pinyin were transcribed from the booklet.
- `correctIndex` values come from the printed answer key. The tests also keep an independently typed copy of the key.
- `listeningText` comes from the listening script.

## Audio and timing

The recording is copied byte for byte to `client/public/hsk1/h11112/listening.mp3`. It's a real MP3 with an ID3 tag. Chromium's `decodeAudioData` measures 921.136 seconds, so listening lasts 922 seconds. The standard 180-second listening review and 1,020-second reading period follow.

## Pictures

The pictures follow the H11221/H11226 style. Original exam photos are not shipped.

| Pictures | Where they come from | Where they're stored |
|---|---|---|
| `l1-example`, `l2-example`, `r1-example` | Copied from H11221, whose worked examples are identical | `client/public/hsk1/h11112/` (WebP) |
| `l1-1`, `l1-2` | Generated with Canva, exported at 900×675 | `client/public/hsk1/h11112/` (WebP) |
| The other 15: `l1-3` … `l1-5`, `l2-6` … `l2-10`, `l3-pictures`, `r1-21` … `r1-25`, `r2-pictures` | Redrawn with built-in ImageGen from `docs/h11112-artwork-prompts.json` | `client/public/hsk1/h11112/` (WebP) |

Existing Test Studio revisions may still use the owner's Cloudinary WebP illustrations. The bundled paper includes a full local set for fresh databases and restores. Staff control visibility in Manage tests.

## Validation (22 November 2026)

- All 184 server tests pass. This includes H11112's answer key, audio hash, timing and full-marks grading, and its hidden-by-default behaviour: students get a 404, staff can preview, and publishing makes it visible.
- Production build passes. Lint shows only the two existing warnings, in `ProgressAnalytics.jsx` and `ConversationManager.jsx`.
