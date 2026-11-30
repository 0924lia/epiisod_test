import { useState } from 'react';
import Icon from './Icon';
import './ChatLauncher.css';

const DISMISSED = 'v3-chat-dismissed';
const wasDismissed = () => {
  try {
    return sessionStorage.getItem(DISMISSED) === '1';
  } catch {
    return false;
  }
};

/**
 * Figma: Chat launcher (21:5937). Lemon CHAT WITH US pill, fixed 24px from the bottom
 * right (above the booking bar when that's showing); a 56px lemon circle on mobile. The
 * mahogany ✕ hides it for the session. The chat panel itself isn't wired up yet.
 */
export default function ChatLauncher({ raised }: { raised: boolean }) {
  const [dismissed, setDismissed] = useState(wasDismissed);
  if (dismissed) return null;

  return (
    <div className={`v3-chat${raised ? ' is-raised' : ''}`}>
      <span className="btn v3-chat__button is-unlinked" aria-label="Chat with us">
        <Icon name="chat" size={20} />
        <span className="v3-chat__label">Chat with us</span>
      </span>
      <button
        type="button"
        className="v3-chat__dismiss"
        aria-label="Hide chat"
        onClick={() => {
          try {
            sessionStorage.setItem(DISMISSED, '1');
          } catch {
            /* private mode: hide for this page only */
          }
          setDismissed(true);
        }}
      >
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}
