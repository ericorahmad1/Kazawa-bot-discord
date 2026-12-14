# SPEC — Kazawa Bot (v1)

> Satu-satunya sumber kebenaran untuk **lingkup Kazawa Bot**. Keputusan khusus Kazawa hanya ditulis di sini; Eric Bot punya SPEC sendiri di repo eric-bot (`../eric-bot/docs/SPEC.md`).
>
> Nomor bagian (§1–§19) **sengaja sama** dengan SPEC Eric, karena kode bersama (identik di kedua repo) menulis rujukan seperti "SPEC §4" atau "SPEC §17.4" di komentarnya. Rujukan itu berlaku untuk SPEC repo tempat kode itu dibaca.
>
> Revisi 3 · 2026-12-14 — perintah `/about` (§4, §5). Revisi 2 · 2026-12-14 — DJ role / vote-skip disetujui (§10). Revisi 1 · 2026-12-13 — dipisah dari SPEC gabungan di eric-bot (sampai rev 5.24, plus keputusan "tanpa AI"). Riwayat di §19.

---

## 1. Keputusan yang Dikunci

| # | Topik | Keputusan |
|---|---|---|
| D1 | Peran | Bot utama **[KZF] Kazawa Family** (komunitas + streaming). Bisa diundang ke server lain (mis. Mondaine), jadi pengaturan per server tetap ada. |
| D2 | Aplikasi Discord | Aplikasi sendiri (bukan Eric Bot), dengan token, DB, dan proses sendiri. Tanpa bot staging; uji di server test + mode dev (§3). |
| D3 | Akses manajemen | Permission Discord (Manage Guild = admin, Moderate Members = mod) + role mod/admin dari `/setup`, + `OWNER_IDS`. |
| D4 | Streaming | Notifikasi live, notifikasi upload video, role "Sedang Live", jadwal stream. Platform: **TikTok** (utama) dan YouTube (opsional); **tanpa Twitch**. Cara mendeteksi live dan upload TikTok diputuskan owner **di awal K2** (§6). |
| D5 | AI | **Tanpa AI.** Modul bersama `ai` tidak didaftarkan: tidak ada `/ask`, `/summary`, `/forget`, tidak ada tabel `ai_*`, tidak ada key Gemini. Alasan: di komunitas publik rawan disalahgunakan dan bisa menghabiskan kuota API. |
| D6 | Hosting | Docker Compose di PC lokal (Windows + Docker Desktop), berdampingan dengan Eric Bot; VPS menyusul dengan `docker-compose.yml` yang sama. Tanpa endpoint HTTPS publik; integrasi memakai polling. |
| D7 | Kode bersama | `src/core` + semua modul kecuali `streams` **identik** dengan Eric Bot, dijaga `shared.lock` (§17.5). Perbedaan perilaku hanya lewat `src/bot.config.ts`. |
| D8 | Modul khusus | Hanya `streams` (K2). |
| D9 | Ditunda ke v2 | User-Installed App, leaderboard/XP, Google Calendar, API masuk untuk pihak ketiga. |
| D10 | Runtime | Node.js **24 LTS**. |
| D11 | Lisensi & bahasa | **MIT**. README, kode, dan komentar dalam bahasa Inggris; `docs/USER_GUIDE.md` dan SPEC ini dalam bahasa Indonesia. |

---

## 2. Profil Bot

| | Kazawa Bot (repo `kazawa-bot`) |
|---|---|
| Aplikasi Discord | Baru, dibuat owner di Developer Portal (K1) |
| Server | [KZF] Kazawa Family, server lain yang diundang owner, + server test |
| Public Bot (Developer Portal) | **Off** (hanya owner yang bisa mengundang). Dinyalakan bila ingin terbuka. Tidak auto-leave (`autoLeaveUnlistedGuilds: false`). |
| Pengguna | Member komunitas |
| Manajemen | Lihat D3 |
| AI | Tidak ada (D5) |
| Modul | Semua modul bersama kecuali `ai`, + `streams` (K2) |

Isolasi dari Eric Bot: repo, token, file DB, volume Docker (`kazawa-bot_bot-data`), dan proses sendiri.

---

## 3. Mode Dev & Server Test

Sama seperti Eric Bot: satu token, dua proses.

| | Produksi (`NODE_ENV=production`, container Docker) | Dev (`NODE_ENV=development`, `pnpm dev` di host) |
|---|---|---|
| Event & command | Semua guild **kecuali** `DEV_GUILD_ID` | **Hanya** `DEV_GUILD_ID` |
| Registrasi slash command | Per-guild ke setiap guild aktif (kecuali dev) | Per-guild ke `DEV_GUILD_ID` |
| File DB | Named volume `bot-data` (`/app/data/kazawa-bot.db`) | `./data/kazawa-bot.dev.db` |
| Musik (yt-dlp + ffmpeg) | Di image Docker | Terpasang di Windows (`winget install yt-dlp.yt-dlp Gyan.FFmpeg`) |
| Job terjadwal | Jalan | Jalan, hanya untuk guild dev |

Server test boleh sama dengan server test Eric Bot (dua aplikasi berbeda tidak saling mengganggu).

---

## 4. Perilaku Kazawa Bot

Semua nilai ini ada di `src/bot.config.ts` (default per guild; yang bisa diubah per server disebut di kolom catatan).

| Aspek | Kazawa Bot | Catatan |
|---|---|---|
| AI | Tidak ada (D5) | `ai.allowedModes: ['off']` sebagai pengaman kedua bila modul terdaftar tanpa sengaja |
| Skip musik | **DJ role**, atau **vote mayoritas** bila pendengar > 2 | Dibuat di K1 sebagai `BotConfig.music` (kode bersama; Eric tetap "siapa saja") |
| Batas lagu | Durasi maks. **15 menit**, maks. **10 lagu/member** di antrean | Batas lain (antrean 100, playlist 50) mengikuti default bersama |
| Audit pesan dihapus/diedit | **Hanya metadata** | Admin bisa menyimpan isi per server lewat `/audit isi` |
| Retensi `audit_logs` | **30 hari** | |
| Prefix `!` | Aktif bawaan | Bisa dimatikan per server (`prefix.allowToggle`) |
| Sapaan untuk owner | Nama tampilan (tanpa gelar) | `persona.ownerTitle: null` |
| Bot menyebut dirinya | **"saya"** | `persona.selfReference` |
| Balas mention | `@Bot help` menjalankan perintah; `@Bot` (dengan atau tanpa teks) dibalas sapaan sesuai waktu (WIB) | Tanpa AI, teks bebas tidak dijawab |
| Zona waktu | Asia/Jakarta | Bisa diubah per server |
| `/about` | Teks perkenalan Kazawa Bot (komunitas serbaguna, berawal dari [KZF] Kazawa's Family), versi, dan lama aktif | `about` di `bot.config.ts`; tanpa nilai, `/about` tidak ada |

**Nama bot** diambil dari `displayName` (`Kazawa Bot`) dan bisa diganti kapan saja; `id` (`kazawa-bot`) tetap.

---

## 5. Matriks Modul

| Modul | Fitur | Status di Kazawa |
|---|---|---|
| `core` | `/menu`, `/help`, `/status`, `/ping`, `/about`, `/setup` | ✔ |
| `moderation` | `/warn`, `/warnings`, `/timeout`, `/kick`, `/ban`, `/purge` | ✔ |
| `management` | `/role`, `/channel lock/unlock`, `/slowmode`, `/announce` | ✔ |
| `audit` | Log kejadian server | ✔ (metadata saja) |
| `welcome` | Sambutan, perpisahan, DM, auto-role | ✔ |
| `reactionroles` | `/rolepanel` | ✔ |
| `music` | `/join` 24/7, `/play` dan kontrol pemutar | ✔ (+ DJ/vote-skip di K1) |
| `ai` | `/ask`, `/summary`, `/forget` | — **tidak didaftarkan** (D5) |
| `tickets` | `/tiket` | ✔ |
| `tempvoice` | Join-to-Create, `/vc` | ✔ |
| `codehelper` | Tawaran thread untuk kode panjang | ✔ (mati bawaan) |
| `voicetracker` | `/voicetime` | ✔ |
| `reminders` | `/remind`, `/reminders` | ✔ |
| `webhooks` | `/trigger` ke n8n | ✔ (nonaktif sampai `WEBHOOK_SIGNING_SECRET` diisi) |
| `streams` | Notifikasi live & upload, role "Sedang Live", jadwal | K2 (khusus Kazawa) |

Perilaku detail tiap modul bersama ada di `src/modules/<modul>/README.md` dan `docs/USER_GUIDE.md`. Aktif/tidaknya per server diatur lewat `/setup`.

---

## 6. Suite Streaming (modul `streams`, K2)

> ⚠️ Bagian ini **ditulis ulang di awal K2**, setelah owner memilih cara deteksi TikTok. Sampai saat itu, isi di bawah adalah batasan yang sudah diketahui dan rancangan awal.

**Batasan yang sudah dicek (2026-12-12):**
1. TikTok **tidak punya API resmi untuk status live**. Yang ada hanya library tidak resmi (memakai endpoint internal, bisa rusak atau diblokir, berisiko melanggar ToS) atau API berbayar pihak ketiga.
2. Status `Streaming` di Discord hanya mengenali URL Twitch/YouTube, jadi role "Sedang Live" **tidak otomatis untuk TikTok** lewat presence.
3. Video baru TikTok secara resmi hanya lewat Display API (`video.list`), yang butuh review aplikasi oleh TikTok dan login sekali oleh tiap kreator.

**Pilihan yang akan diputuskan di awal K2:** perintah manual (mis. `/live`), library tidak resmi, atau API berbayar; plus apakah YouTube dipakai.

### 6.1 Notifikasi live & upload (rancangan awal)
- Langganan per guild di `streams_subscriptions` (nama final mengikuti aturan awalan modul), masing-masing dengan `notify_live` / `notify_upload`, channel tujuan, role ping, dan pesan kustom.
- **YouTube (opsional):** poll RSS `https://www.youtube.com/feeds/videos.xml?channel_id=<id>` tiap 3 menit (tanpa kuota); `videos.list?part=liveStreamingDetails,snippet` (1 unit) membedakan live dari upload/premiere. Butuh `YOUTUBE_API_KEY`.
- **TikTok:** sesuai keputusan K2.
- Deduplikasi lewat id live/upload terakhir. Pesan live bisa di-edit menjadi "Stream selesai" saat live berakhir.
- Setelah bot offline (PC mati), event basi **tidak diumumkan**: live yang sudah selesai dilewati, upload > 6 jam hanya dicatat.

### 6.2 Role "Sedang Live" (rancangan awal)
- Untuk YouTube lewat presence `Streaming` (butuh **Presence Intent**). Untuk TikTok sesuai keputusan K2 (mis. dipasang saat `/live` atau saat deteksi live).
- Hanya untuk member dengan `streamer_role_id` (bila di-set). Rekonsiliasi saat bot start: role dicabut dari yang sudah tidak live.

### 6.3 Jadwal stream (rancangan awal)
- `/schedule add <judul> <waktu> [platform] [deskripsi]`, `/schedule list`, `/schedule remove`.
- Membuat **Discord Scheduled Event** + pengumuman di channel stream; pengingat X menit sebelum mulai (bawaan 15) dengan ping role. Pengingat yang terlewat hanya dikirim bila stream belum mulai.

---

## 7. Gateway Intents & Permission

| Intent | Untuk |
|---|---|
| Guilds, GuildMessages, GuildVoiceStates, GuildModeration, GuildMessageReactions, GuildScheduledEvents | Dasar, audit, musik, jadwal |
| MessageContent* | Prefix `!`, audit, codehelper |
| GuildMembers* | Welcome, auto-role, audit join/leave |
| GuildPresences* | Hanya bila K2 memakai presence (role live YouTube) |

\*privileged, diaktifkan owner di Developer Portal aplikasi Kazawa.

Permission diturunkan otomatis dari modul yang didaftarkan; URL undangan dicetak di log saat start (`invite URL`). `streams` kemungkinan menambah Manage Roles (sudah ada), Create/Manage Events, dan Mention Everyone. Role bot harus berada **di atas** role yang dikelolanya; `/status` memperingatkan bila terlalu rendah.

---

## 8. Sistem Command

### 8.1 Unified Command Adapter
Kode bersama: satu `BotCommand` melayani `/` dan `!` lewat `CommandContext` (detail di `docs/ARCHITECTURE.md`).

### 8.2 Level akses
| Level | Kazawa Bot |
|---|---|
| `everyone` | Semua member |
| `mod` | `mod_role_id`, atau permission Moderate Members |
| `admin` | `admin_role_id`, atau permission Manage Guild |
| `owner` | `OWNER_IDS` |

### 8.3 Registrasi slash command
Per-guild, sync saat start, `guildCreate`, dan setelah `/setup` mengubah modul.

### 8.4 `/setup`
`/setup lihat`, `/setup role admin|mod|dj`, `/setup modul nama aktif`, `/setup prefix karakter [aktif]` (Kazawa boleh mematikan prefix). Pengaturan per modul memakai perintah modulnya (`/audit`, `/welcome`, `/tempvoice`, `/tiket`, `/codehelper`, `/trigger`; `streams` menyusul di K2). Tidak ada pilihan mode AI.

---

## 9. Database

SQLite (better-sqlite3, WAL), satu file per bot. Tabel inti (`schema_migrations`, `guild_configs`, `guild_modules`) dimigrasi framework; tabel lain dimiliki modulnya dan **hanya dibuat untuk modul yang didaftarkan** di `src/index.ts`. Karena itu DB Kazawa **tidak punya tabel `ai_*`**.

| Modul | Tabel (detail di `src/modules/<modul>/migrations/`) |
|---|---|
| moderation | `moderation_warnings` |
| management | `management_channel_locks` |
| audit | `audit_logs` |
| reactionroles | `reactionroles_panels`, `reactionroles_buttons` |
| music | `music_state`, `music_queue` |
| tickets | `tickets` |
| tempvoice | `tempvoice_channels` |
| voicetracker | `voicetracker_sessions`, `voicetracker_heartbeat` |
| reminders | `reminders` |
| streams (K2) | Rancangan awal: langganan stream, penugasan role live, jadwal stream. `platform` = `tiktok` / `youtube` (tanpa `twitch`). Ditulis final di K2. |

`guild_configs.ai_mode` tetap ada (tabel inti bersama) tetapi tidak dipakai Kazawa.

Migrasi forward-only, otomatis saat start, satu transaksi per file; backup otomatis sebelum migrasi baru. Backup harian ke `./backups`, 7 file terbaru disimpan.

---

## 10. Musik 24/7

Sama dengan kode bersama (tanpa Lavalink; `@discordjs/voice` + yt-dlp + ffmpeg; YouTube, YouTube Music, SoundCloud; `/join` 24/7; antrean berlanjut setelah restart). Detail teknis: `src/modules/music/README.md`.

Khusus Kazawa:
- Batas lagu §4 (15 menit, 10 lagu/member).
- **K1: DJ role / vote-skip (disetujui owner 2026-12-14, rev 2).** `/skip` dan `/stop` (serta tombol ⏭️⏹️) langsung jalan untuk DJ role (`/setup role dj`), mod ke atas, dan peminta lagu yang sedang diputar. Selain itu menjadi **vote**, lolos bila lebih dari setengah pendengar manusia di voice channel bot setuju (3 → 2, 4 → 3, 5 → 3). Bila pendengar ≤ 2, siapa saja di voice channel bot boleh langsung skip/stop.
  - **Cara vote:** tanpa tombol baru. `/skip` atau ⏭️ (dan `/stop` atau ⏹️) dari member biasa dihitung sebagai satu suara; bot menjawab di channel "🗳️ … **1/2** suara". Vote kedua dari orang yang sama dijawab privat ("suaramu sudah dihitung"). Vote skip dan vote stop dihitung terpisah.
  - **Batas waktu vote:** tidak ada timer. Vote berlaku untuk lagu yang sedang diputar dan hilang saat lagu berganti; suara orang yang sudah keluar dari voice channel tidak dihitung lagi. Vote hanya disimpan di memori (hilang saat restart).
  - Kontrol lain (`/pause`, `/resume`, `/volume`, `/loop`, `/shuffle`, `/remove`, tombol ⏯️🔁) tetap untuk siapa saja di voice channel bot.
- Diterapkan sebagai `BotConfig.music.skipRule`: `open` (default, perilaku Eric: siapa saja langsung) atau `dj-vote` (Kazawa). Kode bersama v0.19.0, disinkronkan ke eric-bot tanpa mengubah perilaku Eric (§17.5).

⚠️ Memutar dari YouTube melanggar ToS YouTube; risikonya rendah untuk komunitas kecil. Bila YouTube meminta login: perbarui yt-dlp → PO token → cookies akun Google cadangan.

---

## 11. AI

**Tidak dipakai di Kazawa Bot (D5).** Folder `src/modules/ai` tetap ada karena termasuk kode bersama yang disalin identik, tetapi tidak dirangkai di `src/index.ts`. `GEMINI_API_KEY` tidak diisi. Mengaktifkan AI di kemudian hari = keputusan owner baru, dicatat di §19.

---

## 12. Konfigurasi (env, divalidasi zod)

**Wajib:**

```
NODE_ENV=development|production
LOG_LEVEL=info
DISCORD_TOKEN=                   # token aplikasi Kazawa
DISCORD_CLIENT_ID=
DEV_GUILD_ID=                    # server test (§3)
OWNER_IDS=                       # dipisah koma
ALLOWED_GUILD_IDS=               # tidak dipakai Kazawa (tidak auto-leave)
DATABASE_PATH=                   # default ./data/kazawa-bot.db / kazawa-bot.dev.db
MONITOR_CHANNEL_ID=              # opsional
```

**Per modul:**

| Variabel | Modul | Didapat dari | Fase |
|---|---|---|---|
| `YTDLP_PATH`, `FFMPEG_PATH` (opsional) | `music` | Lokasi program bila tidak di PATH | — |
| `WEBHOOK_SIGNING_SECRET`, `WEBHOOK_ALLOW_HTTP` (opsional) | `webhooks` | Dibuat sendiri (≥ 32 karakter) | — |
| `YOUTUBE_API_KEY` | `streams` | Google Cloud Console (YouTube Data API v3), bila YouTube dipakai | K2 |
| Env TikTok (bila ada) | `streams` | Ditentukan di K2 | K2 |
| ~~`GEMINI_API_KEY`~~ | ~~`ai`~~ | Tidak dipakai (D5) | — |

Env modul yang kosong mematikan modul itu tanpa menggagalkan bot; env yang terisi tapi tidak valid menggagalkan start. Secret tidak pernah ditulis ke log.

---

## 13. Struktur Repositori

Sama dengan eric-bot (lihat `docs/ARCHITECTURE.md`), dengan perbedaan:
- `docs/SPEC.md` (dokumen ini) dan `docs/MASTER_PROMPT.md` khusus Kazawa.
- `src/modules/streams/` (K2) tercatat di `shared.lock` → `botOnlyModules`.
- `src/index.ts` tidak merangkai `ai`.

Data pribadi (guild ID, user ID, token) hanya di `.env` dan DB, tidak di repo.

---

## 14. Operasional

- Produksi: di folder `kazawa-bot/`, `docker compose up -d --build`. Project Docker `kazawa-bot`, volume `kazawa-bot_bot-data`, folder backup `./backups`.
- Berjalan **berdampingan dengan Eric Bot** di PC yang sama; masing-masing stack berdiri sendiri (stop/rebuild satu bot tidak menyentuh yang lain). Perkiraan RAM per bot ±60–70 MiB.
- Docker dibangun dari branch yang sedang di-checkout: selalu kembalikan working copy ke `main` sebelum rebuild.
- Langkah detail (pertama kali jalan, update, backup, cek kesehatan): `docs/OPERATIONS.md`.
- VPS (nanti): `docker-compose.yml` yang sama; pindahkan `.env` dan volume/backup.

---

## 15. Fase Implementasi

| Fase | Lingkup | Status / Selesai bila |
|---|---|---|
| **K1. Bootstrap Kazawa** | Repo dari kode bersama v0.18.0 ✅ (PR #1); `pnpm sync-shared` ✅ (dibuat di eric-bot); tanpa AI (PR #2); SPEC & MASTER_PROMPT Kazawa sendiri; aplikasi Kazawa di Developer Portal + `.env` (owner); stack Docker Kazawa; **DJ role / vote-skip** (§10); README & USER_GUIDE Kazawa | Kazawa online di server test dan server Kazawa dengan semua modul bersama (tanpa `ai`); `shared.lock` kedua repo sama; QA #4 |
| **K2. Streaming** | Keputusan cara deteksi TikTok (+ YouTube opsional), tulis ulang §6/§9/§12/QA #8–#9, lalu modul `streams` | QA #8, #9 |
| **K3. Hardening Kazawa** | Uji 24 jam kedua bot bersamaan di Docker lokal, uji restart PC | Kedua bot stabil berdampingan (QA #10, #11) |
| **V. Migrasi VPS** *(saat VPS tersedia)* | Pindahkan stack & data | Bot berjalan di VPS; stack di PC dimatikan |

Di akhir fase: USER_GUIDE, OPERATIONS, README modul, CHANGELOG diperbarui; rilis diberi tag `v0.<n>.0`.

---

## 16. QA Plan (di server test)

Nomor sama dengan SPEC Eric supaya mudah dibandingkan.

| # | Kategori | Skenario | Kriteria Lulus |
|---|---|---|---|
| 1 | Isolasi dev/prod | Proses dev & prod bersamaan, command di server test dan server asli | Hanya satu proses yang merespons di tiap server |
| 2 | Konsistensi hybrid | `!play x` vs `/play x` | Handler sama; embed & tombol identik |
| 3 | Stabilitas 24/7 | `/join`, kosongkan channel, restart proses | Bot kembali ke channel dan melanjutkan lagu + antrean |
| 4 | Tanpa AI | `/help`, `/menu`, `/status`; `@Kazawa Bot apa kabar?`; cek tabel DB | Tidak ada fitur/perintah AI; mention dibalas sapaan; tidak ada tabel `ai_*` |
| 5 | Akses | Member biasa memanggil `/warn` & `/setup` | Ditolak dengan pesan jelas; tercatat di audit |
| 6 | Keamanan mention | `/announce` tanpa opsi ping, pesan berisi `@everyone` | Tidak ada ping yang terkirim |
| 7 | Resiliensi | Cabut Manage Roles, turunkan role bot, URL musik tidak valid | Tidak crash; pesan error menyebut penyebabnya |
| 8 | Notifikasi stream | Akun uji live di TikTok (dan YouTube bila dipakai), lalu upload | Satu notifikasi per event; upload & live dibedakan (ditulis ulang di K2) |
| 9 | Live role & jadwal | Streamer mulai/berhenti live; jadwal 20 menit ke depan | Role ditambah/dicabut; Scheduled Event dibuat; pengingat 15 menit sebelumnya (ditulis ulang di K2) |
| 10 | Backup | Job backup saat bot aktif | `PRAGMA integrity_check` = ok |
| 11 | Pemulihan PC | Stack mati 1 jam (saat ada live/upload uji), lalu nyala lagi | Bot online, musik rejoin, tanpa notifikasi basi |
| 12 | DJ / vote-skip | Member biasa `/skip` dengan 3+ pendengar; DJ `/skip`; 2 pendengar | Vote diperlukan lalu lolos saat mayoritas; DJ langsung; ≤ 2 pendengar langsung |

---

## 17. Arsitektur Modul & Batas Kode

Aturan lengkap (bentuk modul, `defineModule`, event bus, batas impor, logging, test) ada di `docs/ARCHITECTURE.md` dan `docs/ADDING_A_MODULE.md`, dan ringkasnya di `CLAUDE.md`. Pokoknya:

### 17.1 Lapisan
Framework `src/core` (bersama, tanpa fitur) · modul bersama `src/modules/*` · khusus bot: `src/index.ts`, `src/bot.config.ts`, `src/modules/streams`.

### 17.2 Bentuk satu modul
Satu folder per fitur: `index.ts` (`defineModule`), README, `commands/`, `events/`, `jobs/`, `service.ts`, `repository.ts`, `settings.ts`, `views.ts`, `migrations/`, `__tests__/`. Pemisahan command → service → repository dipertahankan.

### 17.3 Perbedaan antar-bot lewat konfigurasi
Semua perbedaan di §4 ditulis di `src/bot.config.ts`. Kode bersama tidak pernah memeriksa nama bot; perbedaan baru = field `BotConfig` baru dengan default aman.

### 17.4 Aturan batas impor
Modul hanya mengimpor `#core` dan filenya sendiri; komunikasi antar-modul lewat event bus; hanya dispatcher yang memanggil `client.on`; akses DB hanya lewat `repository.ts` modul itu. Dicek ESLint di CI.

### 17.5 Kode bersama & pembagian SPEC
- Path bersama tercatat di `shared.lock` (versi semver + hash, dicek CI). Perubahan kode bersama wajib `pnpm shared:bump` + entri "Shared" di CHANGELOG, lalu disalin ke repo lain dengan `pnpm sync-shared ../<repo-asal>` sebagai PR `chore(shared): sync vX.Y.Z from <repo>`.
- **Pembagian SPEC (rev 1):**
  - Keputusan yang hanya mengubah Kazawa → SPEC ini saja.
  - Keputusan yang hanya mengubah Eric → SPEC eric-bot saja.
  - Perubahan kode bersama → dicatat di SPEC repo tempat fitur itu **diminta** (mis. DJ/vote-skip → SPEC ini). Repo lain hanya mendapat PR sync, dan SPEC-nya ikut diubah **hanya bila perilaku bot itu berubah**. Bila hanya kodenya yang berubah, CHANGELOG "Shared" sudah cukup.
  - Fitur bersama baru dikerjakan di repo bot yang membutuhkannya.

### 17.6 Logging & error
Child logger per modul `{ bot, module, guildId }`; error boundary per command/event; modul yang gagal start terlihat di `/status`.

### 17.7 Test
`#core/testing` (context palsu, DB in-memory, jam palsu). Panggilan eksternal (TikTok, YouTube, n8n) selalu ditiru, tidak memanggil API asli.

---

## 18. Alur Kerja

- `main` selalu bisa dijalankan; Docker dibangun dari `main`. Semua perubahan lewat branch + PR, CI (`pnpm check` + build) wajib lulus.
- Branch: `feat/<modul>-<ringkas>`, `fix/…`, `chore/…`, `docs/…`. Conventional Commits dengan scope modul (`core`, `shared` untuk sync).
- 1 PR = 1 modul atau 1 perubahan utuh, usahakan < ±400 baris di luar test.
- Claude boleh membuat branch, commit, dan PR, tetapi **tidak melakukan merge**; owner yang merge.
- Fitur baru: usulkan dulu perubahan SPEC ini (atau README modul untuk fitur kecil) dan tunggu persetujuan; lalu ikuti `docs/ADDING_A_MODULE.md`. Template prompt: `docs/MASTER_PROMPT.md`.
- Rollback: `git checkout v0.<n>.0` + `docker compose up -d --build`; bila ada migrasi baru, pulihkan DB dari `./backups`.

---

## 19. Riwayat Perubahan Plan

**Keputusan Kazawa sebelum pemisahan** (tercatat di riwayat SPEC eric-bot, diringkas di sini):

| Asal | Tanggal | Keputusan |
|---|---|---|
| Eric rev 2 | 2026-12-09 | Dua bot; Kazawa untuk [KZF] Kazawa Family + streaming; satu server test + mode dev |
| Eric rev 5 | 2026-12-10 | Repo `kazawa-bot` terpisah dengan kode bersama identik; hanya `streams` khusus Kazawa; Kazawa dikerjakan setelah Eric (K1–K3) |
| Eric rev 5.6 | 2026-12-10 | Kazawa menyebut dirinya "saya" |
| Eric rev 5.15 | 2026-12-11 | DJ role / vote-skip dipindah ke K1 (hanya dipakai Kazawa) |
| Eric rev 5.24 | 2026-12-12 | Streaming: TikTok utama, YouTube opsional, tanpa Twitch; cara deteksi TikTok diputuskan di awal K2 |
| Keputusan owner (eric PR #27, digantikan dokumen ini) | 2026-12-12 | Kazawa **tanpa AI** |

**Riwayat SPEC Kazawa:**

| Rev | Tanggal | Perubahan | Alasan |
|---|---|---|---|
| 1 | 2026-12-13 | SPEC Kazawa dipisah dari SPEC gabungan di eric-bot. Nomor bagian sama dengan SPEC Eric. Isi: profil & perilaku Kazawa, tanpa AI (D5), streaming TikTok/YouTube menunggu K2, rincian K1 (termasuk DJ/vote-skip dan QA #12), aturan pembagian SPEC (§17.5). | Permintaan owner: "buat file requirement tersendiri supaya perubahan hanya sesuai dengan scope masing-masing" |
| 2 | 2026-12-14 | DJ role / vote-skip disetujui (§10): DJ/mod/peminta lagu langsung, member lain vote mayoritas pendengar, ≤ 2 pendengar langsung; vote lewat `/skip`/`/stop` dan tombol yang sudah ada, berlaku per lagu tanpa timer; `BotConfig.music.skipRule` (kode bersama v0.19.0). | Owner menyetujui usulan §10 ("oke setuju") |
| 3 | 2026-12-14 | Perintah `/about` (alias `!tentang`) di modul `core`: menampilkan teks perkenalan Kazawa Bot, versi, dan lama aktif (§4, §5). Teksnya field baru `BotConfig.about` (kode bersama v0.20.0; default `null` = perintah tidak didaftarkan, jadi Eric Bot tidak berubah). | Permintaan owner: tambahkan info bot lewat perintah seperti `/about` |
