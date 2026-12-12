# Changelog

Format: [Keep a Changelog](https://keepachangelog.com/). "Shared" lists changes
to code shared with Eric Bot (version in `shared.lock`).

## [Unreleased]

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
- README, CLAUDE.md, OPERATIONS and USER_GUIDE for Kazawa; Docker project
  `kazawa-bot` (volume `kazawa-bot_bot-data`).
