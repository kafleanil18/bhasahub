# Pinyin chart external audio test

This branch makes the pinyin chart play recordings from [audio-cmn](https://github.com/hugolpz/audio-cmn) and [PinYinSound](https://github.com/cmguo/PinYinSound). The chart does not request or play the app's AI pinyin voice, saved pinyin recordings, device speech, or generated tone beeps. The voice picker and admin recording controls are hidden on the chart. The same external clips also serve the single-syllable tone quiz, character writing pronunciation, and measure-word reference audio described below.

The chart includes a local copy of its default syllable list. When the pinyin table API is unavailable on localhost, the default cells still render and their external recordings can play. When the API is available, its table replaces the local default.

## Other Practice Studio uses

The single-syllable tone quiz now uses the 1,588 default-chart clips as its question bank. The server assigns stable opaque IDs, proxies audio, and grades answers from its private catalog so the numbered filename does not reveal the tone in browser requests. Existing teacher pinyin recordings are not used in this quiz on this branch; their old answer records are excluded from this branch's tone progress. Tone-pair word playback remains separate.

Character writing has a Listen button for entries with one marked or numbered pinyin reading and a matching clip. The measure-word reference has Listen buttons for its ten isolated measure words; the full example phrases still use their existing voice. These pages display source credit where the clips are played. The quiz requires the backend, while the chart's default cells can load without it.

## Coverage

The default chart renders 397 distinct syllables, each with four tone choices: **1,588 sounds**. The `audio-cmn` 64k syllable directory contains 1,587 of those recordings. `PinYinSound` supplies `ju4.mp3`, the remaining sound. The generated [file manifest](../client/src/practice/pinyinAudioManifest.json) records the filenames in both upstream repositories so that missing tones in an edited chart appear unavailable instead of falling back to the app's audio.

The server's valid syllable list also names eight syllables that the default initial/final grid does not currently render: `wei`, `wen`, `yin`, `ying`, `yo`, `you`, `yuan`, and `yue`. The two collections lack `yo2`, `yo3`, and `yo4`, so adding `yo` to the chart would leave three unavailable tones. Coverage here refers to the chart actually rendered by the default table.

The upstream manifests were checked on 14 December 2026. The example `cmn-ma1.mp3` and `ju4.mp3` URLs both returned HTTP 200. The app streams files directly from GitHub Raw, so playback requires a connection to that host. Audio quality and pronunciation need listening review; filename coverage alone does not establish either.

## Licensing before production use

The `audio-cmn` README credits its syllable recordings to Chen Wang under **CC BY-SA** but does not identify the license version. [The open issue asking for the version](https://github.com/hugolpz/audio-cmn/issues/17) has no response. The `PinYinSound` repository contains no license or README granting reuse. A public GitHub repository by itself does not grant general reuse rights; see [GitHub's licensing guidance](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository).

This branch is for evaluation. Before deploying these sounds, confirm the `audio-cmn` CC BY-SA version and obtain a reuse grant for `ju4.mp3` from the `PinYinSound` rights holder, or replace that recording with one carrying a clear license. Then finalize the required attribution and license notice.
