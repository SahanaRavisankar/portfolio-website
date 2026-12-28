import { replies, sections } from '../../data/content.js';

// Returns the next terminal log and the section to scroll to (if any).
export function runCommand(log, raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return { log };
  if (cmd === 'clear') return { log: [] };
  const text = Object.hasOwn(replies, cmd) ? replies[cmd] : 'Unknown command. Type help.';
  return {
    log: [...log, { cmd, text }],
    target: cmd === 'resume' ? 'downloads' : sections.find((s) => s.id === cmd)?.id,
  };
}
