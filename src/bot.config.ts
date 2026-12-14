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
  // Shown by /about (SPEC §4).
  about:
    "Kazawa Bot adalah asisten komunitas serbaguna yang dirancang untuk menjaga ritme server tetap aktif, teratur, dan responsif. Berawal dari ekosistem [KZF] Kazawa's Family, Kazawa kini hadir untuk membantu server mana pun mengelola moderasi, utilitas harian, dan interaksi anggota tanpa konfigurasi yang rumit.",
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
  // No AI in Kazawa Bot (SPEC rev 5.26): the ai module is not registered in src/index.ts.
  // As a second guard, the only allowed mode is off, so registering it by mistake
  // still answers nothing and stores nothing.
  ai: { allowedModes: ['off'], defaultMode: 'off' },
  // Everyone, owners included, is addressed by display name; the bot calls itself "saya".
  persona: {
    ownerTitle: null,
    selfReference: 'saya',
  },
});
