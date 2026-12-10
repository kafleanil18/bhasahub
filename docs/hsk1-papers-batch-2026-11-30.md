# HSK 1 papers added on 30 November 2026

Eighteen HSK 1 mock tests added from the user's `mock1.zip` and `allothermock.zip`, unpacked into the
ignored `mock_test_pdf/` folder. Before processing, the codes were checked against the nine papers
already bundled (H11226, H10901, H11556, H11221, H11112, H11009, H11332, H11440, H11552). None repeat.

They follow [adding-hsk-mock-test.md](adding-hsk-mock-test.md) and are bundled like H11332. Each has
`server/data/hsk<code>.js` and `client/public/hsk1/h<code>/`.

| Paper | Booklet | Answer key | Listening script | Audio (bundled) | Length |
|---|---|---|---|---|---|
| H10902 | `H10902.pdf` pp. 2–10 | same PDF p. 13 | same PDF pp. 11–12 | MP3 re-encoded from 192 kbps | 867 s |
| H11003 | `H11003.pdf` pp. 2–10 | same PDF p. 13 | same PDF pp. 11–12 | MP3 re-encoded from 192 kbps | 884 s |
| H11004 | `H11004.pdf` pp. 2–10 | same PDF p. 13 | same PDF pp. 11–12 | MP3 re-encoded from 192 kbps | 878 s |
| H11005 | `H11005.pdf` pp. 2–10 | same PDF p. 13 | same PDF pp. 11–12 | MP3 re-encoded from 192 kbps | 923 s |
| H11006 | `H11006试题.pdf` | `H11006答案.pdf` | `H11006听力文本.pdf` | `HSK1 - H11006.mp3`, byte for byte | 903 s |
| H11007 | `H11007试题.pdf` | `H11007答案.pdf` | `H11007听力文本.pdf` | `HSK1 - H11007.mp3`, byte for byte | 921 s |
| H11008 | `H11008试题.pdf` | `H11008答案.pdf` | `H11008听力文本.pdf` | `HSK1 - H11008.mp3`, byte for byte | 907 s |
| H11113 | `H11113试题.pdf` | `H11113答案.pdf` | `H11113听力文本.pdf` | `HSK1 - H11113.mp3`, byte for byte | 921 s |
| H11220 | `H11220试题.pdf` | `H11220答案.pdf` | `H11220听力材料.pdf` | `HSK1 - H11220.mp3`, byte for byte | 921 s |
| H11222 | `H11222试题.pdf` | `H11222答案.pdf` | `H11222听力材料.pdf` | `HSK1 - H11222.mp3`, byte for byte | 929 s |
| H11223 | `H11223试题.pdf` | `H11223答案.pdf` | `H11223听力材料.pdf` | `HSK1 - H11223.mp3`, byte for byte | 910 s |
| H11224 | scan `11224试题及答案.pdf` pp. 2–10 | same scan p. 14 | same scan pp. 11–13 | AAC in MP4, byte for byte as `listening.m4a` | 918 s |
| H11225 | scan `11225试题及答案.pdf` pp. 2–10 | same scan p. 14 | same scan pp. 11–13 | AAC in MP4, byte for byte as `listening.m4a` | 912 s |
| H11227 | scan `11227试题及答案.pdf` pp. 2–10 | same scan p. 14 | same scan pp. 11–13 | AAC in MP4, byte for byte as `listening.m4a` | 922 s |
| H11329 | `H11329.pdf` | `H11329答案.pdf` | `H11329听力材料.pdf` | MP3 from `H11329.wma` | 904 s |
| H11330 | `H11330.pdf` | `H11330答案.pdf` | `H11330听力材料.pdf` | MP3 from `H11330.wma` | 900 s |
| H11331 | `H11331.pdf` | `H11331答案.pdf` | `H11331听力材料.pdf` | MP3 from `H11331.wma` | 907 s |
| H11451 | scan `H11451.pdf` pp. 2–10 | **none supplied**: worked out, needs checking | `H11451卷听力材料.docx` | MP3 re-encoded from 320 kbps | 901 s |

The `.doc` and duplicate `(1)` files in the zips are the same booklets, keys and scripts, so they
weren't used.

## Publication defaults

All eighteen have `publishedByDefault: false`. Staff can preview and publish each one under **Manage tests**. Publish a paper once its pictures are redrawn (see below), or earlier if
the cut-outs are acceptable.

## Things to check

- **H11451 has no printed answer key.** `correctIndex` was worked out from the listening script, the
  pictures and the reading questions. Every item has one clear answer, but check it against a printed
  key when one turns up, and update `server/data/hsk11451.js` and its row in `server/test/hsk1.test.js`
  together:

  ```
  1-5 ✓ ✕ ✓ ✓ ✕   6-10 A C B C B   11-15 B F D A E   16-20 C C A A B
  21-25 ✕ ✓ ✕ ✕ ✓   26-30 F A C B D   31-35 B A C D E   36-40 C A E B F
  ```

- **H11451 Q19's script line is garbled.** The script reads "坐出租车去那儿，多少钱？ 问：坐出租车去那儿18块钱。",
  with the statement and the question swapped. The data uses "坐出租车去那儿，18块钱。 问：坐出租车去那儿多少钱？".
  Listen to the recording and correct `listeningText` if it differs.
- **H11451 is a different paper from the H11451 header in H11552's script.** The earlier batch noted that
  H11552's listening script was headed "H11451". This zip has the real H11451 booklet, script and
  recording, and their contents don't match H11552.
- **H11003 Q17 option A is printed as "0"**, with no 年 after it, probably a typo. It is kept as printed.
  It is a wrong option (the answer is C, 7年), so scoring isn't affected.
- **H10902 prints two questions numbered 28 in reading part 2.** The second one is Q29, and it is stored as Q29.
- **The scanned papers (H11224, H11225, H11227, H11451) were read from page images**, as there is no text layer.
  Their keys were typed from the scanned answer pages (H11451 has none).

## Pictures

Question pictures originally came from booklet cut-outs: singles
960×720, A/B/C strips 1500×640, A–F boards 1200×1600, JPEG. The worked-example pictures (`l1-example`,
`l2-example`, `r1-example`) are H11112's illustrations, since the examples are identical in every booklet.

- Text PDFs: positions came from `pdftohtml -xml`, with each panel cropped from a 216 dpi render.
  Question pictures total about 730 KB per paper.
- Scans: regions were placed by hand on a 60 dpi grid and trimmed to the picture automatically. The
  pictures were then denoised and greyscaled to about 1.4 MB per paper. They are grainy, so redraw
  these first.

H11224 and H11225 have all 17 question pictures replaced with illustrations. H11227 has all 11 listening pictures replaced and 6 reading pictures left. Across the batch, 45 of 306 question pictures have been redrawn. The remaining pictures and answer-key constraints are tracked in
[hsk1-batch-2026-11-30-canva-picture-list.md](hsk1-batch-2026-11-30-canva-picture-list.md). The
prompts are in `docs/h<code>-artwork-prompts.json`.

## Audio

Small MP3s are copied byte for byte. Large ones (192 and 320 kbps, 20–36 MB) and the WMA recordings were
converted to 64 kbps mono MP3, as the earlier batch did with H11332 and H11440:

```
ffmpeg -i mock_test_pdf/10902/H10902.mp3 -vn -ac 1 -codec:a libmp3lame -b:a 64k client/public/hsk1/h10902/listening.mp3
ffmpeg -i mock_test_pdf/11329/H11329.wma -vn -ac 1 -codec:a libmp3lame -b:a 64k client/public/hsk1/h11329/listening.mp3
```

The same commands were used for H11003, H11004, H11005, H11330, H11331 and H11451. H11224, H11225 and
H11227's files are named `.mp3` but are AAC audio in an MP4 container, so they are bundled as
`listening.m4a`, as H11226 is. Lengths were measured with `ffprobe` on the bundled files and rounded up
for `listeningSeconds`.

## Checks (30 November 2026)

`server/test/hsk1.test.js` checks each paper the same way as the earlier batch. It checks the key, 8
groups × 5 questions with examples, 20 distinct pictures that are real JPEGs, the audio hash and length,
full marks with the key, and `publishedByDefault: false`. For the 14 text PDFs, the data's answers were
also compared with a fresh parse of the printed answer sheets, and all match. `npm test` (253 tests)
passes, `npm run build` passes, and `npm run lint` shows only warnings in files this change doesn't touch.

Not yet checked in the browser: open `/tests/h<code>` as staff and confirm that the audio plays, the
pictures load and the printed key scores 40/40.

## Source files (SHA-256)

```
5485c6f62ecc73d4a4a0175bad6bd2a49e83ee694e6eb623603189f2e779d4d5  10902/H10902.mp3
f0a8e32b0126f759916251d901f5b0b2baaeb6c6d8855ed2c90bf04091cc78fe  10902/H10902.pdf
5485c6f62ecc73d4a4a0175bad6bd2a49e83ee694e6eb623603189f2e779d4d5  10902/HSK1 - H10902.mp3
c5542008c165ed59f55f3a2a91f4452150d10401c5449db70c49344441396a70  11003/H11003.mp3
07ecc0db8ab30ab2abe159139e6473ad347f6190c9cd36f28a6174bd22e33a19  11003/H11003.pdf
c5542008c165ed59f55f3a2a91f4452150d10401c5449db70c49344441396a70  11003/HSK1 - H11003.mp3
ee5eb84151d7bbfd74800609b3dff7a02785043354fa2c39fb7c61217a023767  11004/H11004.mp3
5b51bde9c9df652d7aa681313aee49dcda92aaa8e1b2f64682246c2a70bc6a07  11004/H11004.pdf
ee5eb84151d7bbfd74800609b3dff7a02785043354fa2c39fb7c61217a023767  11004/HSK1 - H11004.mp3
d42621d4632a145ebd0584cb8e47a6ca837cf5d787e6d8404484485e9230beee  11005/H11005.mp3
25caf242ea1454e06a088a35b98f63bf1a3427418212c952a487df97cb5a97d7  11005/H11005.pdf
d42621d4632a145ebd0584cb8e47a6ca837cf5d787e6d8404484485e9230beee  11005/HSK1 - H11005.mp3
3ae8925698e797832e35ddf4777793f2c6afbd8534f77538381adac008ef29b5  11006/H11006.mp3
382a36a762a20f3d68da85adfae2afc19abf29a68961b7ca024d2e3ceb89aaf4  11006/H11006.pdf
835dc6943b38f77c33e0226df5709c94c8be1e75bcf481c356f8a9510f3419c0  11006/H11006听力文本.pdf
2c5c37a278dc2f965dfcfab20ff2106a721e7be1c8ec7aae2956ff77dc308b8a  11006/H11006答案(1).pdf
99ee0bfad3fdf3d20d9857f4c51fa614b44a278f04ba67c0ba9d99897ea5d9de  11006/H11006 答案.pdf
2c5c37a278dc2f965dfcfab20ff2106a721e7be1c8ec7aae2956ff77dc308b8a  11006/H11006答案.pdf
65de4a6b4c8e291ac83296cce6c14263de46ff6fb885fbe2ae572f3a14b34c33  11006/H11006试题.pdf
059e6580f46eac703d2ff01acacfb859bd37fd48ffa6d752f9db239ea807d806  11006/HSK1 - H11006.mp3
b3ee3567e51469fc0969d0b2e79194dc13a49086710eb146b4f38dae2a15bae4  11007/H11007.mp3
e2a1a811694128781faef543cc340a55f393af579cb3e767abb3f96799e82be4  11007/H11007.pdf
723addd55b7bd6f7b39624d34a9e5920246e60f2c3c74d809e75957e49a80682  11007/H11007听力文本(1).pdf
723addd55b7bd6f7b39624d34a9e5920246e60f2c3c74d809e75957e49a80682  11007/H11007听力文本.pdf
d3fcd9d888cd406fdbcef7d850400ac89b6ee9962df5e7691bc4bc12e9a6f5d9  11007/H11007答案(1).pdf
ba4792704d4e7ed4d49251b3a9caa50e552caebf562f77f740824370b48c843c  11007/H11007 答案.pdf
d3fcd9d888cd406fdbcef7d850400ac89b6ee9962df5e7691bc4bc12e9a6f5d9  11007/H11007答案.pdf
68911f10d0596d10deb1b61aaef29ea954570cae6c045fc7f08e857984e0a521  11007/H11007试题.pdf
99c63fa9b6736fb6ba4fd4386cce8e2b9094db8c7d2f5f408b7e196cfbe496c9  11007/HSK1 - H11007.mp3
f3f0169c56a0285c134e61821450aa765bda5d01a569227d4bd04499ed86f0ad  11008/H11008听力文本(1).pdf
f3f0169c56a0285c134e61821450aa765bda5d01a569227d4bd04499ed86f0ad  11008/H11008听力文本.pdf
aa89ff6eb895a671bb9393877a82a055134a184dd4caf659793509b7af4c1cce  11008/H11008答案.pdf
b7a6fb9d76d3a958397c871ab707da5b7ab95fcac54731f51c755bfc1d63a1cd  11008/H11008试题.pdf
036308603bd8c4874c0ca5c7d82d3e167e69bdf7fb35d847939637e2e2f138dd  11008/HSK1 - H11008.mp3
cbcf56ac7d3c71949460c76e83c9ad0ecf9149184a3c61f76733881137b07f70  11113/H11113听力文本.pdf
c9626cf21fd05a8db8da60b2a0973e4e22981b18cc7d324ec8629abd4ab45537  11113/H11113答案.pdf
200cf5ade9d7997aa253dcc4206b8c9f9aa1ef79ab03942fddbf8aa9e63532d2  11113/H11113试题.pdf
24e0b16c7f7ae091b5c06f4c0d09538fd37992b3ee1f61936bddc78f388d9718  11113/HSK1 - H11113.mp3
ad8e7f057d2ece6db7c92d76df548ecbf12172c54345607def2b6f36763656ac  11220/H11220.doc
1941d175c47236e211353567fab7076d278f87e26e901c6c8b4ba55419a0429c  11220/H11220.pdf
257ebc55a10393826a6d6a82e9496b08cb28015920a1bfec6c9cda7edc0a9fdc  11220/H11220.wma
8965ddf09cf6e7ae3d788de9dc34c0f5a6bea00d9b37e9a0ba9c1a0b25001432  11220/H11220听力文本.pdf
8965ddf09cf6e7ae3d788de9dc34c0f5a6bea00d9b37e9a0ba9c1a0b25001432  11220/H11220听力材料.pdf
7b136c03c61d6b7a46a227ea531521dc289cc35e729b4eba9a696dcc3b2f846e  11220/H11220答案.pdf
1941d175c47236e211353567fab7076d278f87e26e901c6c8b4ba55419a0429c  11220/H11220试题.pdf
e9c65994a47e976a317fadaad8f77c466f3c11b5dbe1a10637ce02feca44613d  11220/HSK1 - H11220.mp3
1ea4789c240c870beb0f7d68b48490d3c940082818a6c8b7ad21119301a98de7  11222/H11222.doc
fd03e3768c812516511c78f8d7fc7adb09bf3b6fefb90892d111d2877cede769  11222/H11222.pdf
34b2be5d5089dfb02dfead8ce06752f99778a50aeda448251d0a2c1e78a0c1a7  11222/H11222.wma
79af3d3743b7d784355e8c79da23909ee95be3031749fcbe27e677921ad914c5  11222/H11222听力文本.pdf
79af3d3743b7d784355e8c79da23909ee95be3031749fcbe27e677921ad914c5  11222/H11222听力材料.pdf
0e19935cd920baae2b8994d60446c23ed9b48101e4b0a8b445b00a89c66f5efa  11222/H11222答案.pdf
fd03e3768c812516511c78f8d7fc7adb09bf3b6fefb90892d111d2877cede769  11222/H11222试题.pdf
2775c6ab3dea70c63b995e3d1ffcc2084c11baf01c5d3f471c8faa397f9b7c46  11222/HSK1 - H11222.mp3
aa6338ae57f22c3f220d1def739c0fbe6f8aca72ee6305e5919af4ff3b0afb98  11223/H11223.doc
6038c8ebcb7a2c350ef5602e076d8894da77b003731f1c5302a76dbf3b331c75  11223/H11223.pdf
7ae2f9a13db04355ea2bf6db2050e318b9d67cccb139bdc55c6d38623ea988fe  11223/H11223.wma
d7203f4b9a23d85f88c463f446a84bfe49c2ca0c43d889b7621bd1358790aa54  11223/H11223听力文本.pdf
d7203f4b9a23d85f88c463f446a84bfe49c2ca0c43d889b7621bd1358790aa54  11223/H11223听力材料.pdf
ab0b7850fdbe68fbfe2647c43e028bc5ef539cbbd4a3dfc4b74e6c960b7ebaf1  11223/H11223答案.pdf
6038c8ebcb7a2c350ef5602e076d8894da77b003731f1c5302a76dbf3b331c75  11223/H11223试题.pdf
02fc5e0caeb1534b8b336a97fa5e8da9b5bb13c86ac0a71c7786c2cc0627ee10  11223/HSK1 - H11223.mp3
d7f11ffd18806a86bf49884d9435b31132e23c0f1ba179b0a8da7f5f073c679b  11224/11224试题及答案.pdf
ab4dd70edd0f95c4a38f180e85d483d5ad1407ef29fc24f0e726c287c1f50609  11224/H11224.mp3
d6521eb7be6580117f84774a8be36de9d59e589b3e02f514e29bd18023289bb7  11225/11225试题及答案.pdf
be460f1c2be517c1064fc42622c28ab507c7896479cfa48282d0548567776ba6  11225/H11225.mp3
fa012e93da7ef0b0e6956ce0d50f9366c317dce55be057244801f9a7654dab6a  11227/11227试题及答案(1).pdf
fa012e93da7ef0b0e6956ce0d50f9366c317dce55be057244801f9a7654dab6a  11227/11227试题及答案.pdf
68eb81a76cd777c3936d70ac7f45cffe8b09dfef3156eba22d5301aa14de8ca4  11227/H11227.mp3
0d46aa018891630732aa20217cbe5a4945a831376a2f828d2390b43ec4a91a05  11329/H11329.doc
5b119dffaef843f5367d344991b2f9569b7040ff333c53c1ad1724cfb3cc26a2  11329/H11329.pdf
e3ad82a3e2e50bf3f257baf52a4e93acefe57cd87d44b26fb47e9159f803b7f0  11329/H11329.wma
3764834a15d07d9bb01b947f5263283ebbda9de9fb18b740396366737b935c19  11329/H11329听力材料.pdf
bfc35b64bf91b0f12c7588e630416311b1060b10e8ccc625d2b15e911c211bef  11329/H11329答案(1).pdf
bfc35b64bf91b0f12c7588e630416311b1060b10e8ccc625d2b15e911c211bef  11329/H11329答案.pdf
430290bc0451d8d56c46995e8a78fbee258250c1e70f1d31fcc101aaa428164a  11330/H11330.doc
b4025071c993ee6a327fc24a2236b0451abde72970457f786713c694a7c9c6c5  11330/H11330.pdf
92f289e9d19ad373e94a825347578d3038bf3e7fac0d908b83c134567c75aadd  11330/H11330.wma
0e9b7f3c1da53fb83caa7da1dec8db4eef4d157c78eaa888ecb8931bb86db872  11330/H11330听力材料(1).pdf
0e9b7f3c1da53fb83caa7da1dec8db4eef4d157c78eaa888ecb8931bb86db872  11330/H11330听力材料.pdf
10fdf094dee25b621b995fa5d52f768972dabb2bb944b1f2c59eac981e64b274  11330/H11330答案(1).pdf
10fdf094dee25b621b995fa5d52f768972dabb2bb944b1f2c59eac981e64b274  11330/H11330答案.pdf
3410a9824d7b29e6cb1b0566a6be4d2e57b3934a27f98823e0c202964a862e30  11331/H11331.doc
ea4278f6502c716b141741df99eff42a327ff9a99c6e2e4ded98df17d0cdfcb0  11331/H11331.pdf
c0ec68abf027b39a0f2c4a340b2b7a9717ee821e34349bdaf13590920b40bf60  11331/H11331.wma
5d3826b6e46de3363e396537d49e01f8d8b450f075362de55f0f31d89a8dc254  11331/H11331听力材料(1).pdf
5d3826b6e46de3363e396537d49e01f8d8b450f075362de55f0f31d89a8dc254  11331/H11331听力材料.pdf
26d84868c5d9af30e618c798b8c416f100481c399fb2726eefd54955c752d58b  11331/H11331答案.pdf
e49a8bf455870a8d6cc1adf0cde3300c1be0f523a5ba80057a64d34106226aea  11451/H11451.mp3
647bf8078e661e0ae668cc58796e509bbba94f44a466415da3a7aaa2b238e6a6  11451/H11451.pdf
31713a76376219d1a5cf6292d8065399a9b3e1e90905f7fc9fb8fc6905bab277  11451/H11451卷听力材料(1).docx
31713a76376219d1a5cf6292d8065399a9b3e1e90905f7fc9fb8fc6905bab277  11451/H11451卷听力材料.docx
```
