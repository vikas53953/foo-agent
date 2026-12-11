// Spec: 03-shell-1 §3.4 left shell as re-skinned by CR-0074 (Grok F01): a row of bot tiles above the groups, one per
// foo and helper chat already in the chat list (no new data); the open chat's tile sits on a rounded selected fill.
// Opening a tile is the same `openChat` a chat row runs (03-shell-1 §3.4.7); the first-run foo tile stays disabled. The open
// chat's tile is the current one (aria-current, like the open chat's row is selected); tapping it returns to that chat:
// newest message, caret in the composer (PC gate G1 on ba489ad: "tapping Chotu does nothing").
import { t } from '../../shared/copy/t';
import { TID } from '../../shared/testids';
import type { ChatRow } from '../../shared/types';
import { useStore } from '../store/index';
import { selectAgentName, selectSetupComplete } from '../store/settings';
import { selectOpenChatId } from '../store/ui';
import { openChat, returnToChat } from '../shell/actions';
import { Avatar } from '../ui/Avatar';
import { botTileRows } from './rules';
import styles from './BotTiles.module.css';

export function BotTiles() {
  const byId = useStore((s) => s.chats.byId);
  const order = useStore((s) => s.chats.order);
  const openId = useStore(selectOpenChatId);
  const agent = useStore(selectAgentName);
  const setupComplete = useStore(selectSetupComplete);
  const rows: ChatRow[] = botTileRows(order, byId);
  if (rows.length === 0) return null;
  return (
    <div className={styles.tiles} role="group" aria-label={t('sidebar.bots.label')} data-testid={TID.sidebarBots}>
      {rows.map((row) => {
        const name = row.kind === 'foo' ? agent : row.title;
        const disabled = !setupComplete && row.kind === 'foo';
        const selected = row.id === openId;
        return (
          <button
            key={row.id}
            type="button"
            className={styles.tile}
            aria-current={selected || undefined}
            disabled={disabled}
            data-state={selected ? 'selected' : 'idle'}
            data-chat-id={row.id}
            data-testid={TID.sidebarBotTile}
            onClick={() => (selected ? returnToChat(row.id) : openChat(row.id))}
          >
            <Avatar face={row.face} name={row.title} kind={row.kind} color={row.helper?.color ?? row.colorToken} size="list" />
            <span className={styles.name}>{name}</span>
          </button>
        );
      })}
    </div>
  );
}
