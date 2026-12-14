import { createTestContext, createTestModuleContext, replyText } from '../../testing/index.js';
import { describe, expect, it } from 'vitest';
import { defineBotConfig } from '../../config/bot-config.js';
import { defineModule } from '../../module/define.js';
import { createAbout } from '../commands.js';
import { createCoreModule } from '../index.js';
import type { BotRuntime } from '../runtime.js';

const runtime = { version: '1.2.3', startedAt: Date.now() - 90_000 } as unknown as BotRuntime;
const about = createAbout(() => runtime);
const stub = defineModule({ name: 'stub', description: 'Stub' });

describe('/about', () => {
  it('shows the configured text, version and uptime to everyone', async () => {
    const botConfig = defineBotConfig({
      id: 'test-bot',
      displayName: 'Test Bot',
      about: 'Test Bot membantu server.',
    });
    const ctx = createTestContext({ module: createTestModuleContext(stub, { botConfig }) });
    await about.execute?.(ctx);
    expect(ctx.replies[0]?.ephemeral).toBe(false);
    expect(replyText(ctx.replies[0])).toBe('Test Bot membantu server.');
    const payload = ctx.replies[0]?.payload;
    const embed = typeof payload === 'string' ? undefined : payload?.embeds?.[0];
    const data = embed && 'toJSON' in embed ? embed.toJSON() : embed;
    expect(data?.title).toBe('Tentang Test Bot');
    expect(data?.fields?.map((field) => field.value)).toEqual(['v1.2.3', '1m']);
  });

  it('is registered only when BotConfig.about is set', () => {
    const names = (options: { about?: boolean }) =>
      createCoreModule([], () => runtime, { allowPrefixToggle: true, ...options }).commands?.map(
        (command) => command.name,
      );
    expect(names({ about: true })).toContain('about');
    expect(names({})).not.toContain('about');
    expect(defineBotConfig({ id: 'x', displayName: 'X' }).about).toBeNull();
  });
});
