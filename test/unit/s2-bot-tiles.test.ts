// Spec: 03-shell-1 §3.4 left shell, CR-0074 (Grok F01) bot tiles: foo first, then helper chats in list order; groups,
// mirrors, private and archived chats are not tiles.
import { describe, expect, it } from 'vitest';
import type { ChatRow } from '../../src/shared/types';
import { botTileRows } from '../../src/renderer/chatlist/rules';

const row = (id: string, kind: ChatRow['kind'], extra: Partial<ChatRow> = {}) =>
  ({ id, kind, private: false, archived: false, ...extra }) as ChatRow;

describe('bot tiles', () => {
  it('puts foo first, then helpers in list order, and leaves out groups, mirrors, private and archived chats', () => {
    const rows = [
      row('h1', 'helper'),
      row('g', 'group'),
      row('foo', 'foo'),
      row('p', 'foo', { private: true }),
      row('w', 'wa_mirror'),
      row('h2', 'helper', { archived: true }),
      row('h3', 'helper'),
    ];
    const byId = Object.fromEntries(rows.map((r) => [r.id, r]));
    expect(botTileRows(Object.keys(byId), byId).map((r) => r.id)).toEqual(['foo', 'h1', 'h3']);
  });
});
