# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/). "Shared" lists changes
to code shared with Eric Bot (version in `shared.lock`).

## [Unreleased]

### Shared (v0.20.0)
- core: `/about` (prefix alias `tentang`) shows the bot's introduction,
  version and uptime. The text is the new `BotConfig.about`; the default
  `null` leaves the command out, so bots that do not set it are unchanged.

### Shared (v0.19.0)
- music: DJ role / vote-skip (SPEC §10). New `BotConfig.music.skipRule`:
  `open` (default, unchanged behaviour) or `dj-vote`. With `dj-vote`, `/skip`,
  `/stop`, ⏭️ and ⏹️ act at once for mods, the DJ role and the track's
  requester, or when 2 or fewer people listen; anyone else adds a vote that
  passes when more than half of the human listeners agree. Votes are per
  track and kept in memory.

### Shared (v0.18.0)
- Bootstrapped from Eric Bot's shared code v0.18.0 (phase K1): framework,
  all shared modules, templates, lint rules and scripts. Earlier shared
  changes are listed in the eric-bot repository's CHANGELOG.

### Kazawa Bot
- `bot.config.ts` for a community bot (SPEC §4): stays in any server it is
  invited to, prefix can be switched off per server, Discord permissions
  grant admin/mod, audit keeps metadata only for 30 days, music up to 15
  minutes per track and 10 tracks per member, calls itself "saya".
- **No AI** (SPEC rev 5.26): the shared `ai` module is not registered, and
  `bot.config.ts` only allows the AI mode `off` as a second guard. A mention
  with text gets the greeting.
- Music uses `skipRule: 'dj-vote'` (DJ role / vote-skip, SPEC §10).
- `/about` with Kazawa Bot's introduction (`about` in `bot.config.ts`, SPEC rev 3).
- README, CLAUDE.md, OPERATIONS and USER_GUIDE for Kazawa; Docker project
  `kazawa-bot` (volume `kazawa-bot_bot-data`).
