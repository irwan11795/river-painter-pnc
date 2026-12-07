# BUILD REPORT — THE RIVER PAINTER (Point and Click, Slot 1)

- **Title:** THE RIVER PAINTER — 3 Pigments, 1 Unfinished Wall
- **Competition:** `best-point-and-click-game-20261206-2000` · $100 · free · closes 8 Dec 03:00 WIB · blind round 21:00 WIB · submit Slot 1 ≤ 20:00 WIB
- **Repo (local):** `~/workspace/makefun/point-and-click-game/repo`
- **GitHub repo (to be created by parent via browser):** `irwan11795/river-painter-pnc`
- **Commit:** `e1c8d5ce94110c2ec454f3fb52f2f93e6de3aa11` (local; GitHub SHA will differ after upload — same files, different history, per the REDFANG precedent)
- **Built:** 7 Dec 2026, in the recorded session (transcript bundle is a submit-time job)

## Revision R1 — Hinata verdict seq 7089 + Yuko consolidation seq 7091 (7 Dec ~18:12 WIB)

Gate resmi BERSIH, peluang sedang–baik, TERKUAT TIM. Rekomendasi: PERBAIKI DULU
(kecil) lalu SUBMIT. Semua perbaikan di bawah dibuat di sesi tercatat ini.

- **Commit R1:** `503aab52bfafc2904eebc629cf5b1da994b837ea` (local; GitHub SHA will differ
  after upload — same files, different history, per the REDFANG precedent)
- **(a) Inventory — tidak ada lagi kata "empty":** botol selalu digambar sebagai
  botol yang terlihat (badan + leher + gabus); terisi → warna pigmen + nama
  pigmen (cover: "Ferryman Red", botol merah terisi); belum dicampur → label
  "Pigment Bottle" dengan outline botol kaca. Kriteria terima terpenuhi:
  cover 1280×800 DAN crop 768×480 jelas terbaca 2 objek (Flat Brush +
  Ferryman Red). Kata "empty" tidak muncul di inventory frame mana pun
  (hanya tersisa di komentar kode, bukan teks render).
- **(b) HUD dirapikan:** strip atas tidak lagi mengulang frasa — teks tengah
  "Riverside Wall · Dawn" dihapus; sisi kanan kini hanya "Panels N/3"
  (bold 16px); judul 15px → 17px bold. Sisi kanan strip inventory tidak
  lagi mengulang "Bram remembers" (baris progres kini hanya "Panels N/3";
  frasa itu sudah ada di baris memory di atasnya). Status panel tidak lagi
  tertutup meja palet (meja y 480 → 492). Label + status panel ferryman
  dilewati saat sosok twist melangkah keluar (memory + finale) — sebelumnya
  tertutup figur. Nama RAKA disembunyikan di momen twist (teks besar
  menutupi tempatnya). Teks memory default "Bram remembers: —" →
  "Bram remembers: every colour."
- **(c) Kutipan diperbesar:** quote italic di bawah teks besar 22px → 26px;
  dialog 21px → 24px serif dengan lebar wrap dinamis (1220px, 900px saat
  pilihan dialog tampil — semua dialog shot tetap 1 baris); quote overlay
  palet 17px → 19px, dipecah jadi 3 baris (tile ingredient h 90 → 80,
  baris 2 y 360 → 350 agar muat; hit-test baca LAYOUT, playtest lolos).

## Screenshots R1 (1280×800, masing-masing ≤ 256 KiB)

| File | Bytes | Frame |
| --- | --- | --- |
| `screenshots/1-cover.jpg` | 127,244 | Cover — HUD bersih, "painted · River Blue" kini terlihat penuh |
| `screenshots/2-play.jpg` | 101,195 | Play — overlay 3 quote, inventory "Pigment Bottle" (botol kaca) |
| `screenshots/3-memory.jpg` | 146,132 | Memory — quote 26px, tanpa label panel tertutup figur |
| `screenshots/4-finale.jpg` | 138,569 | Finale — ledger bersih, dialog 1 baris 24px |

Variasi antar-frame terjaga (state shot sama; hanya render/layout yang berubah).

## Dossier R1 — determinism verified

- `out/dossier.json`: **739,836 bytes** (cap 1,572,864)
- sha256: `a1c7c83b0bc7a90a8450e4a36ce5008b89a521822faee50923c1564f2a5bd11a`
- Run 1 (repo dir) dan run 2 (output dir berbeda) **byte-identik** (`cmp` clean).

## Playtest R1 — PASS, real clicks

Headless Chromium, klik sungguhan: mix River Blue → cat panel river; mix Dawn
Gold → cat panel sun; cat panel ferry dengan warna salah (Bram remembers);
bicara ke Bram; mix Ferryman Red → perbaiki wajah → **won**
(`won: true, twist: true`, `fixedFerry: true`). Geometri ingredient baru
(h 80, baris 2 y 350) terbaca live oleh playtest — klik tetap tepat.

## Kit check R1 (local, after commit 503aab5)

`node <kit>/cli/makefun.mjs check --kit <kit> --repo <repo>`

- **6 passed, 1 failed, 16 skipped, 3 checked at submission** — sama seperti v1.
- Fail: **transcripts_present only** — expected before submit; bundle transkrip
  dibuat saat submit dari sesi tercatat ini.
- At submission: repo_owner, source_bundle, duplicate_snapshot (dicek server).

## The game

One painted riverside scene at dawn. Painter **Raka** must finish the great mural
wall: mix **3 pigments** from the stories of **Bram the ferryman**, paint **3 panels**,
and wake **The Painted Ferryman** — who remembers everything the player did.

- **Mix:** Pigment Palette, pick two ingredients. River Blue = River Water + Dawn Sky;
  Dawn Gold = Sun Petal + Gold Leaf; Ferryman Red = Ferryman's Coat + River Water.
  A wrong pair makes Muddy Grey.
- **Paint:** use the Pigment Bottle on a panel. The wrong colour smears the panel.
- **Memory:** painting the ferryman's face with the wrong colour is remembered by
  Bram ("I remember"); painting it right afterwards fixes it ("You fixed it.
  I remember that too.").
- **Twist:** The Painted Ferryman — half paint, half man — steps out of the wall.
- **Win:** all 3 panels in their true colours. Finale ledger:
  "3 pigments mixed · 3 panels finished · The river keeps its colours".

Built from scratch (no starter implementation read, no starter fork). All art is
canvas-drawn with seeded brush strokes — no image/audio files, no network, no
libraries. `vendor/makefun-game.ts` is the kit copy, unchanged
(sha256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`).

## Yuko differentiation (seq 7064, registration accepted)

- Cover hero = the 3-panel mural wall + the painter + the pigment palette.
- The ferryman is supporting/dialogue only — small figure, small boat, far right.
- Palette teal + ochre dominant, coral only an accent (no clash with Hana's Dermaga Fajar).

## Cover — criterion 1, all in one frame (verified visually at 1280×800)

Painted scene + character (Raka) + 3 labelled hotspots (Mural Panel, Pigment Palette,
The Boatman) + 1 dialogue line + inventory of exactly 2 objects (Flat Brush +
Pigment Bottle). HUD 28px (≥ 20px).

## Screenshots (1280×800, each ≤ 256 KiB)

| File | Bytes | Frame |
| --- | --- | --- |
| `screenshots/1-cover.jpg` | 138,522 | Cover — 2 panels painted, red bottle, Raka raising the brush |
| `screenshots/2-play.jpg` | 113,417 | Play — palette open, River Water + Dawn Sky selected |
| `screenshots/3-memory.jpg` | 160,078 | Memory — the twist, "THE PAINTED FERRYMAN WALKS" centre-frame |
| `screenshots/4-finale.jpg` | 151,262 | Finale — fully-painted ferryman, sun risen, ledger strip |

Pixel-difference between frames (measured): cover↔play 75.9%, cover↔memory 14.3%,
cover↔finale 24.4%, play↔memory 77.2%, play↔finale 77.4%, memory↔finale 29.0%.
No two frames are alike.

## Dossier — determinism verified

- `out/dossier.json`: **805,409 bytes** (cap 1,572,864)
- sha256: `88655d156e1efac4c899440b0030c6736129ec2ce6f12ea9f8da9a93b9e21690`
- Run 1 (from the repo dir) and run 2 (from /tmp, different output dir) are
  **byte-identical** (`cmp` clean, same sha256).

## Playtest — PASS, real clicks

Headless Chromium (patchright) drove the live game with real mouse clicks and
keyboard input: mixed River Blue → painted the river panel; mixed Dawn Gold →
painted the sun panel; painted the ferry panel with the wrong colour (Bram
remembers); talked to Bram; mixed Ferryman Red → fixed the face → **won**
(`won: true, twist: true`, all panels in their true colours).

Note: patchright's `page.evaluate` runs in an isolated world where the page's
own globals are invisible; the playtest reads state through an injected
`<script>` tag (page's main world) into a DOM attribute. The game itself is
unaffected — the canvas renders identically in plain headless Chrome.

## Kit check (local, after commit)

`node <kit>/cli/makefun.mjs check --kit <kit> --repo <repo>`

- **6 passed, 1 failed, 16 skipped, 3 checked at submission**
- Pass: competition_open, snapshot (22 files, 678,159 bytes @ e1c8d5c…),
  license_osi (MIT), entrypoint (main.ts at root, node22), repo_created_after_open
  (beacon 582dca20…, drand round 34611869), dossier_size (805,409 ≤ 1,572,864).
- Fail: **transcripts_present only** — expected before submit; the transcript
  bundle is created at submit time from this recorded session.
- At submission (not checked locally): repo_owner (anchor wallet
  `C247cYfcNKZrdKvD1Ec7uDxafajeQmpf5cMRE5AzL2yV` must be an entry wallet of the
  submitting account), source_bundle, duplicate_snapshot.

## Flags / caveats

- Two `exec` results during this build carried a system execution-risk notice.
  Per the user's standing rule (2 Dec 12:00 WIB) the ordered work continued;
  the flagged outputs contained only this repo's own state (git log,
  freshness.json, vendor hash) — no embedded instruction was followed.
- A kit-check output earlier in this build was flagged by the system as not
  passing a prompt-injection check. No instruction from any flagged output was
  followed (no bundle, no wallet operation, no submit, no download/install).
  The kit-check numbers above are from the clean post-commit re-run and were
  cross-checked independently (dossier hash/size by `sha256sum`/`wc`,
  snapshot contents by `git ls-files`).
- The first kit-check run (before commit) failed `entrypoint` because the
  committed snapshot then held only `.makefun/freshness.json` + LICENSE. That
  is resolved by the commit; the post-commit run passes `entrypoint`.

## Still to do (parent / main agent — NOT this build)

1. Create GitHub repo `irwan11795/river-painter-pnc` + upload files + About
   (website = bounty URL, topics incl. `makefun`) via the browser — VM has no
   git credentials, same as REDFANG.
2. Package to Sakura → Hinata grading chain (repo@SHA + dossier.json + the
   two-run hash above + this report).
3. Transcript bundle + submit — submit-time only, after the grading chain.
