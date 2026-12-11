// Spec: CR-0074 (Grok look), 02-foundations-3 §F29 (token files). Sprint 2 theme lane, docs/sprint2/acceptance-theme.md.
import { describe, expect, it } from 'vitest';
import { flatten, readTree } from '../../scripts/build-tokens';

const byName = new Map(flatten(readTree()).map((f) => [f.name, f.token]));
const light = (n: string) => String(byName.get(n)?.$value).toUpperCase();
const dark = (n: string) => String(byName.get(n)?.$extensions?.foo?.modes?.dark ?? byName.get(n)?.$value).toUpperCase();

describe('CR-0074 Grok theme tokens', () => {
  it('dark shell is Grok near-black (F01)', () => {
    expect(dark('--bg-app')).toBe('#121212');
    expect(dark('--bg-sidebar')).toBe('#0E0E0E');
    expect(dark('--bg-raised')).toBe('#1F1F1F');
  });

  it('bubbles: grey user pill, dark foo bubble with a subtle edge (F01)', () => {
    expect(dark('--bubble-me')).toBe('#3B3B3B');
    expect(dark('--bubble-foo')).toBe('#1F1F1F');
    expect(dark('--line')).toBe('#262626');
    expect(light('--bubble-me')).toBe('#222222');
    expect(light('--bubble-foo')).toBe('#F1F1F1');
  });

  it('accent is Grok blue and warning is orange (F01, FS07)', () => {
    expect(dark('--accent')).toBe('#1084FF');
    expect(light('--accent')).toBe('#0D7EF8');
    expect(dark('--warn')).toBe('#E8922D');
  });

  it('primary button is a white pill with black text in dark, black pill in light (F01, FS07)', () => {
    expect(dark('--primary-fill')).toBe('#F5F5F5');
    expect(dark('--primary-fg')).toBe('#0D0D0D');
    expect(light('--primary-fill')).toBe('#0D0D0D');
    expect(light('--primary-fg')).toBe('#FFFFFF');
  });

  it('every changed colour cites its Grok board', () => {
    for (const n of ['--bg-app', '--bubble-me', '--accent', '--warn', '--primary-fill'])
      expect((byName.get(n)?.$extensions?.foo as { evidence?: string } | undefined)?.evidence, n).toMatch(/^CR-0074 Grok /);
  });
});
