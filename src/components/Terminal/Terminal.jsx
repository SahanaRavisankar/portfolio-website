import { useEffect, useRef, useState } from 'react';
import { level, replies } from '../../data/content.js';
import { runCommand } from './commands.js';
import './Terminal.css';

const chips = ['whoami', 'skills', 'work', 'about', 'resume', 'contact'];
const boot = [
  { text: 'Loading save file... done.' },
  { cmd: 'whoami', text: replies.whoami },
  { text: 'Type help to see all commands.' },
];

export default function Terminal() {
  const [log, setLog] = useState(boot);
  const [value, setValue] = useState('');
  const out = useRef(null);

  useEffect(() => {
    out.current.scrollTop = out.current.scrollHeight;
  }, [log]);

  function run(raw) {
    const next = runCommand(log, raw);
    setLog(next.log);
    if (next.target) setTimeout(() => document.getElementById(next.target).scrollIntoView(), 600);
  }

  function submit(e) {
    e.preventDefault();
    run(value);
    setValue('');
  }

  return (
    <div className="term">
      <div className="term-top">
        <i className="dot" /><i className="dot" /><i className="dot" />&nbsp;sahana@save-file<em>LVL {level}</em>
      </div>
      <div className="term-out" ref={out} aria-live="polite">
        {log.map((line, i) => (
          <span key={i}>
            {line.cmd && <b>{`> ${line.cmd}\n`}</b>}
            {`${line.text}\n\n`}
          </span>
        ))}
      </div>
      <form className="cmd" onSubmit={submit}>
        <label htmlFor="cmd-input">&gt;</label>
        <input id="cmd-input" enterKeyHint="go" value={value} onChange={(e) => setValue(e.target.value)} autoComplete="off" autoCapitalize="off" placeholder="try: whoami" />
      </form>
      <div className="chips">
        {chips.map((c) => (
          <button key={c} type="button" onClick={() => run(c)}>{c}</button>
        ))}
      </div>
    </div>
  );
}
