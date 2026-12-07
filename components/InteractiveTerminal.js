import React, { useState, useEffect, useRef } from 'react';
import { OPERATOR, PROJECTS, SKILL_CATEGORIES, BACKGROUND_LOGS } from '@/data/portfolio';

const COMMAND_LIST = ['help', 'about', 'projects', 'skills', 'logs', 'contact', 'github', 'clear'];

const INITIAL_OUTPUT = [
  { type: 'system', text: 'SENTINEL INTERACTIVE SHELL v2.6 — Client-side portfolio console' },
  { type: 'muted', text: 'Type "help" to list available commands, or press Tab to autocomplete.' },
];

export default function InteractiveTerminal({ isOpen, onClose }) {
  const [lines, setLines] = useState(INITIAL_OUTPUT);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);

    const promptEntry = { type: 'prompt', text: cmd };

    if (cmd === 'clear') {
      setLines([]);
      return;
    }

    let response = [];

    switch (cmd) {
      case 'help':
        response = [
          { type: 'accent', text: 'AVAILABLE COMMANDS:' },
          { type: 'text', text: '  about     — Operator profile and technical focus' },
          { type: 'text', text: '  projects  — List featured verified projects' },
          { type: 'text', text: '  skills    — Display technical arsenal by domain' },
          { type: 'text', text: '  logs      — Education, internship & certifications' },
          { type: 'text', text: '  contact   — Display verified contact channels' },
          { type: 'text', text: '  github    — Open github.com/YamamoJuan in a new tab' },
          { type: 'text', text: '  clear     — Clear terminal output' },
        ];
        break;

      case 'about':
        response = [
          { type: 'accent', text: OPERATOR.fullName },
          { type: 'text', text: OPERATOR.role },
          { type: 'muted', text: OPERATOR.subtitle },
          { type: 'muted', text: 'Background: IT Undergraduate Student · Former TKJ Vocational Student.' },
        ];
        break;

      case 'projects':
        response = [
          { type: 'accent', text: `DEPLOYED OPERATIONS (${PROJECTS.length} verified repositories):` },
          ...PROJECTS.map((p) => ({
            type: 'text',
            text: `  ${p.id}  ${p.name.padEnd(28, ' ')} [${p.category}]`,
          })),
          { type: 'muted', text: 'Tip: Scroll to section 03 or press Ctrl+K to open any repository directly.' },
        ];
        break;

      case 'skills':
        response = [
          { type: 'accent', text: 'TECHNICAL ARSENAL:' },
          ...SKILL_CATEGORIES.map((cat) => ({
            type: 'text',
            text: `  ${cat.code} ${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`,
          })),
        ];
        break;

      case 'logs':
        response = [
          { type: 'accent', text: 'BACKGROUND LOGS:' },
          ...BACKGROUND_LOGS.timeline.map((t) => ({
            type: 'text',
            text: `  [${t.period}] ${t.title} — ${t.organization}`,
          })),
          { type: 'muted', text: 'Certifications: Google AI Professional Certificate & AI Data/Research tracks.' },
        ];
        break;

      case 'contact':
        response = [
          { type: 'accent', text: 'VERIFIED CHANNELS:' },
          { type: 'text', text: `  Email     : ${OPERATOR.email}` },
          { type: 'text', text: `  GitHub    : ${OPERATOR.links.github}` },
          { type: 'text', text: `  LinkedIn  : ${OPERATOR.links.linkedin}` },
          { type: 'text', text: `  Instagram : ${OPERATOR.links.instagram}` },
        ];
        break;

      case 'github':
        if (typeof window !== 'undefined') {
          window.open(OPERATOR.links.github, '_blank', 'noopener,noreferrer');
        }
        response = [
          { type: 'accent', text: `Opening ${OPERATOR.links.github} in a new tab...` },
        ];
        break;

      default:
        response = [
          {
            type: 'error',
            text: `Command not recognized: "${cmd}". Type "help" to see supported commands.`,
          },
        ];
        break;
    }

    setLines((prev) => [...prev, promptEntry, ...response]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, history.length - 1);
      setHistoryIdx(nextIdx);
      setInput(history[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = COMMAND_LIST.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-0 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Portfolio Terminal"
    >
      <div
        className="w-full sm:max-w-2xl bg-sentinel-bg border border-sentinel-border shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-sentinel-surface border-b border-sentinel-border">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-sentinel-lime" />
            <span className="font-mono text-xs tracking-wider text-sentinel-text">
              sentinel@yamamojuan:~
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline font-mono text-[10px] text-sentinel-dim">
              TAB: AUTOCOMPLETE · ESC: CLOSE
            </span>
            <button
              type="button"
              onClick={onClose}
              className="font-mono text-xs text-sentinel-muted hover:text-sentinel-lime px-1.5 py-0.5 border border-sentinel-border"
              aria-label="Close terminal"
            >
              ×
            </button>
          </div>
        </div>

        {/* Output Area */}
        <div
          ref={scrollRef}
          onClick={() => inputRef.current?.focus()}
          className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-y-auto h-72 sm:h-80 space-y-1.5 cursor-text"
        >
          {lines.map((line, i) => {
            if (line.type === 'prompt') {
              return (
                <div key={i} className="pt-1.5 text-sentinel-text">
                  <span className="text-sentinel-emerald">juan@sentinel</span>
                  <span className="text-sentinel-dim">:~$ </span>
                  <span>{line.text}</span>
                </div>
              );
            }
            if (line.type === 'accent') {
              return (
                <div key={i} className="text-sentinel-lime whitespace-pre-wrap">
                  {line.text}
                </div>
              );
            }
            if (line.type === 'error') {
              return (
                <div key={i} className="text-amber-400/90 whitespace-pre-wrap">
                  {line.text}
                </div>
              );
            }
            if (line.type === 'muted' || line.type === 'system') {
              return (
                <div key={i} className="text-sentinel-muted whitespace-pre-wrap">
                  {line.text}
                </div>
              );
            }
            return (
              <div key={i} className="text-sentinel-text/90 whitespace-pre-wrap">
                {line.text}
              </div>
            );
          })}
        </div>

        {/* Quick Command Pills */}
        <div className="px-4 py-2 bg-sentinel-surface/60 border-t border-sentinel-border flex flex-wrap gap-1.5">
          {['help', 'about', 'projects', 'skills', 'contact', 'clear'].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => {
                executeCommand(cmd);
                inputRef.current?.focus();
              }}
              className="font-mono text-[10px] px-2 py-0.5 bg-sentinel-bg border border-sentinel-border text-sentinel-muted hover:text-sentinel-lime hover:border-sentinel-emerald transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Input Row */}
        <div className="flex items-center gap-2 px-4 py-3 bg-sentinel-surface border-t border-sentinel-border font-mono text-xs sm:text-sm">
          <span className="text-sentinel-emerald shrink-0">juan@sentinel:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command..."
            autoComplete="off"
            spellCheck="false"
            aria-label="Terminal command input"
            className="flex-1 bg-transparent text-sentinel-text placeholder:text-sentinel-dim focus:outline-none"
          />
          <span className="w-2 h-4 bg-sentinel-lime animate-blink shrink-0" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
