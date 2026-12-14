import { defineBotConfig } from '#core';

/**
 * Kazawa Bot: community bot for [KZF] Kazawa Family and other servers it is
 * invited to (SPEC §2, §4). Everything that makes it behave differently from
 * Eric Bot belongs in this file; most values are the safe defaults of
 * `defineBotConfig`, written out so the differences are easy to compare.
 */
export const botConfig = defineBotConfig({
  id: 'kazawa-bot',
  displayName: 'Kazawa Bot',
  // May stay in any server it is invited to (Public Bot is off in the Developer Portal).
  autoLeaveUnlistedGuilds: false,
  // Prefix commands are on by default; admins may switch them off per server.
  prefix: { default: '!', allowToggle: true },
  // Manage Server counts as admin and Moderate Members as mod, plus the /setup roles.
  access: { trustDiscordPermissions: true },
  // Public community: only metadata of deleted/edited messages, kept 30 days.
  // Admins can store message text per server with /audit isi.
  audit: { retentionDays: 30, storeMessageContent: false },
  // Music limits (SPEC §4). /skip and /stop: mods, the DJ role and the song's
  // requester at once; others vote, a majority of listeners passes (SPEC §10).
  music: { maxTrackMinutes: 15, maxPerUser: 10, skipRule: 'dj-vote' },
  // AI per server: off, stateless (default, nothing stored) or short (10 turns, 24 hours).
  // persistent is not allowed in Kazawa Bot (CLAUDE.md rule 8).
  ai: {
    allowedModes: ['off', 'stateless', 'short'],
    defaultMode: 'stateless',
    cooldownMs: { stateless: 30_000, short: 10_000 },
    dailyUserLimit: 20,
    dailyGuildLimit: 300,
    summaryAccess: 'mod',
    summaryMaxMessages: 50,
  },
  // Everyone, owners included, is addressed by display name; the bot calls itself "saya".
  persona: {
    ownerTitle: null,
    selfReference: 'saya',
  },
});
