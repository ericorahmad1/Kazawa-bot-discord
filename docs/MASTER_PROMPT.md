# MASTER PROMPT — Kazawa Bot

Dua template: **A** untuk mengerjakan fase dari SPEC §15, **B** untuk menambah atau mengubah fitur. Aturan tetap di bawah juga tercantum di `CLAUDE.md`, jadi prompt cukup berisi bagian "tugas".

---

## A. Prompt fase

Kamu mengimplementasikan Kazawa Bot (repo `kazawa-bot`) sesuai `docs/SPEC.md` di repo ini. Dokumen itu satu-satunya sumber kebenaran untuk lingkup Kazawa: baca bagian yang relevan sebelum menulis kode, dan jangan menambahkan fitur di luar lingkup fase.

**Kerjakan Fase `<K1 | K2 | K3>`** sesuai tabel di SPEC §15. Pecah menjadi beberapa PR bila lebih dari satu modul (SPEC §18).

## B. Prompt fitur baru

Tambahkan/ubah fitur **`<deskripsi singkat>`** di Kazawa Bot, sebagai modul **`<bersama | khusus Kazawa>`**.

1. Usulkan dulu perubahan SPEC Kazawa (baris di §5 + subbagian singkat) atau isi README modul untuk fitur kecil, lalu tunggu persetujuan. Jangan mengubah SPEC eric-bot kecuali perilaku Eric Bot ikut berubah (SPEC §17.5).
2. Ikuti `docs/ADDING_A_MODULE.md`: `pnpm new:module`, service + test, command/event/job, migrasi baru bila perlu, daftarkan di `src/index.ts`. Bila kode bersama berubah, `pnpm shared:bump` lalu sinkronkan ke eric-bot dengan PR `chore(shared): sync vX.Y.Z from kazawa-bot`.
3. Kerjakan di branch `feat/<modul>-<ringkas>`, akhiri dengan `pnpm check` lulus, langkah uji manual di server test, lalu buka PR. Jangan merge.

---

## Aturan tetap

1. Stack: Node.js 24 LTS, TypeScript strict, pnpm, discord.js v14, better-sqlite3 (WAL), `@discordjs/voice` + yt-dlp + ffmpeg (musik, tanpa Lavalink), zod, pino, vitest. **Tanpa AI** (SPEC D5).
2. Lapisan (SPEC §17.1): `src/core` (bersama, tanpa fitur), modul bersama `src/modules/*`, khusus Kazawa hanya `src/index.ts`, `src/bot.config.ts`, dan `src/modules/streams`.
3. Setiap fitur adalah modul mandiri (`defineModule`), dengan pemisahan command → service → repository.
4. Patuhi batas impor (SPEC §17.4): modul hanya memakai `#core` dan filenya sendiri, berkomunikasi lewat event bus, tidak membaca tabel modul lain.
5. Perbedaan dengan Eric Bot hanya lewat `bot.config.ts` (SPEC §17.3). Kode bersama tidak boleh memeriksa nama bot.
6. Setiap command adalah satu `BotCommand` lewat `CommandContext`; tidak ada handler terpisah untuk `!` dan `/`.
7. Hanya dispatcher yang memanggil `client.on`; job memeriksa `ctx.handlesGuild()`.
8. Balasan memakai `allowedMentions: { parse: [] }` kecuali yang memang dirancang untuk ping (notifikasi stream/jadwal).
9. Skema DB hanya berubah lewat file migrasi baru (forward-only).
10. Tidak ada secret, guild ID, atau user ID di kode, test, maupun contoh; semua lewat env yang divalidasi zod (SPEC §12).
11. Git: branch per perubahan, Conventional Commits dengan scope modul, satu PR per modul, `shared.lock` dinaikkan setiap kali kode bersama berubah. Claude tidak melakukan merge.
12. Setiap PR: `pnpm check` lulus, README modul + `docs/USER_GUIDE.md` / `docs/OPERATIONS.md` diperbarui, langkah uji manual sesuai QA SPEC §16.
13. Jika versi library atau perilaku Discord/yt-dlp/TikTok/YouTube berbeda dari SPEC, berhenti dan laporkan. Jangan menebak.
