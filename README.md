# Kazawa Bot

A Discord bot for the **[KZF] Kazawa Family** community (and other servers it
is invited to), built from small, self-contained modules. Every command works
both as a slash command (`/help`) and with a text prefix (`!help`), from a
single definition.

> Status: **phase K1 (bootstrap)**. Kazawa Bot shares its framework and modules
> with its sister bot [Eric Bot](https://github.com/ericorahmad1/eric-bot-discord),
> where they were built first (phases E1–E6). Streaming alerts come in K2.

## Features

All modules below are shared with Eric Bot; the phase is when they were built
there.

| Module | What it does | Phase |
|---|---|---|
| `core` | `/help`, `/menu`, `/status`, `/ping`, `/setup`; replies to mentions with a greeting | ✅ E1 |
| `moderation`, `management`, `audit`, `welcome`, `reactionroles` | Server management | ✅ E2 |
| `music` | Music from YouTube, YouTube Music, SoundCloud (`/play`, queue, player buttons) with yt-dlp + ffmpeg, continues after restarts; 24/7 voice presence (`/join`, `/leave`) | ✅ E3 |
| `ai` | `/ask`, `@bot` questions and replies, `/summary` (mods), `/forget`; nothing stored by default (Gemini) | ✅ E4 |
| `reminders` | `/remind`, `/reminders`: personal reminders, delivered in the channel (or by DM) | ✅ E5 |
| `voicetracker` | `/voicetime`: how long members spend in voice (180 days, AFK channel excluded) | ✅ E5 |
| `tempvoice` | Join to Create: a hub voice channel makes a channel per member, deleted when empty (`/vc`, `/tempvoice`) | ✅ E5 |
| `tickets` | Help tickets as private threads with staff, from a panel button or `/tiket buka` | ✅ E5 |
| `codehelper` | For IT servers (off by default): offers a thread for messages with long code blocks | ✅ E5 |
| `webhooks` | `/trigger`: signed outgoing webhooks to n8n or other automation (admin) | ✅ E5 |
| `streams` | Kazawa only: live and upload alerts (TikTok first, YouTube optional), "live" role, stream schedule | K2 |

How the shared code stays identical in both repositories:
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Tech stack

Node.js 24 · TypeScript (strict) · discord.js 14 · SQLite (better-sqlite3, WAL)
· zod · pino · Vitest · Docker Compose.

## Quick start

Requirements: Node.js 24, pnpm 10 (`corepack enable`), a Discord application
and an empty test server.

```bash
pnpm install
cp .env.example .env        # fill in token, IDs (see comments in the file)
pnpm dev                    # answers only in DEV_GUILD_ID
```

Run it permanently with Docker:

```bash
docker compose up -d --build
docker compose logs -f bot
```

Details: [docs/OPERATIONS.md](docs/OPERATIONS.md). How to use the bot (in
Indonesian): [docs/USER_GUIDE.md](docs/USER_GUIDE.md).

## Development

| Command | Does |
|---|---|
| `pnpm dev` | Run with hot reload against the test server |
| `pnpm check` | Lint + typecheck + tests + shared-code check (what CI runs) |
| `pnpm build` / `pnpm start` | Compile to `dist/` and run it |
| `pnpm new:module <name>` | Scaffold a new module |
| `pnpm sync-shared ../eric-bot` | Copy shared code updates from Eric Bot |

The code is organised as a small framework (`src/core`) plus one folder per
feature (`src/modules/<name>`). Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
first, then [docs/ADDING_A_MODULE.md](docs/ADDING_A_MODULE.md).

## Roadmap

K1 bootstrap from Eric Bot's shared code → K2 streaming (TikTok, YouTube) → K3
hardening (both bots running together). The full plan for both bots, in
Indonesian, is in the eric-bot repository: [SPEC.md](https://github.com/ericorahmad1/eric-bot-discord/blob/main/docs/SPEC.md).

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Security
issues: [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)
