'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { banner, mobileBanner, help, startText } from '@/data/terminal';
import './terminal.css';

interface OutputLine {
  text: string;
  className: string;
  /** Visitor input: shown as plain text. Other lines are trusted markup from `data/terminal`. */
  isInput?: boolean;
}

const LINE_DELAY_MS = 80;

export default function TerminalPage() {
  const [lines, setLines] = useState<OutputLine[]>([]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [showCommand, setShowCommand] = useState(true);
  const [crtActive, setCrtActive] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Lines still to be typed out, and the one timer that is pending at any moment
  // (next line, or the hand-off to the portfolio after `start`).
  const queueRef = useRef<OutputLine[]>([]);
  const timerRef = useRef<number | undefined>(undefined);

  const printNext = useCallback(() => {
    const next = queueRef.current.shift();
    if (!next) return;
    setLines((prev) => [...prev, next]);
    timerRef.current = window.setTimeout(printNext, LINE_DELAY_MS);
  }, []);

  const addLines = useCallback(
    (newLines: string[], className: string) => {
      queueRef.current = newLines.map((text) => ({ text, className }));
      printNext();
    },
    [printNext]
  );

  /** Stops the typing effect and returns whatever had not been printed yet. */
  const takePending = useCallback(() => {
    window.clearTimeout(timerRef.current);
    const pending = queueRef.current;
    queueRef.current = [];
    return pending;
  }, []);

  // Show initial banner
  useEffect(() => {
    const isMobile = window.innerWidth <= 768;
    const bannerLines = isMobile ? mobileBanner : banner;
    addLines(bannerLines, '');
    textareaRef.current?.focus();
    return () => {
      takePending();
      setLines([]);
    };
  }, [addLines, takePending]);

  // Coming back after `start` can restore this page as it was left, behind the
  // transition overlay with no prompt.
  useEffect(() => {
    const onPageShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      setCrtActive(false);
      setShowCommand(true);
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  // Auto-scroll
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  // Override body styles for terminal page
  useEffect(() => {
    const prev = document.body.style.cssText;
    document.body.style.cssText =
      'margin:0;padding:0;height:100vh;overflow:hidden;background:#d8d8d8;';
    return () => {
      document.body.style.cssText = prev;
    };
  }, []);

  const processCommand = useCallback(
    (cmd: string) => {
      const trimmed = cmd.trim().toLowerCase();

      // Finish any output still being typed so it can't mix with this command's.
      const pending = takePending();
      setLines((prev) => [
        ...prev,
        ...pending,
        {
          text: `visitor@wenhaohe:~$ ${cmd.trim()}`,
          className: 'no-animation',
          isInput: true,
        },
      ]);

      switch (trimmed) {
        case 'help':
          addLines(help, 'color2 margin');
          break;
        case 'start':
          setShowCommand(false);
          setLines((prev) => [
            ...prev,
            ...startText.map((text) => ({ text, className: 'color2 margin' })),
          ]);
          timerRef.current = window.setTimeout(() => {
            setCrtActive(true);
            timerRef.current = window.setTimeout(() => {
              window.location.href = '/';
            }, 1200);
          }, 300);
          break;
        case 'clear':
          setLines([]);
          break;
        case 'banner': {
          const isMobile = window.innerWidth <= 768;
          addLines(isMobile ? mobileBanner : banner, '');
          break;
        }
        default:
          setLines((prev) => [
            ...prev,
            {
              text: `<span class="inherit">Command not found. For a list of commands, type <span class="command-text">'help'</span>.</span>`,
              className: 'error',
            },
          ]);
          break;
      }
    },
    [addLines, takePending]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = input;
      setHistory((prev) => [...prev, cmd]);
      setHistoryIndex(history.length + 1);
      processCommand(cmd);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIdx = historyIndex - 1;
        setHistoryIndex(newIdx);
        setInput(history[newIdx] || '');
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex < history.length) {
        const newIdx = historyIndex + 1;
        setHistoryIndex(newIdx);
        setInput(history[newIdx] || '');
      }
    }
  };

  return (
    <div className="terminal-page">
      {/* CRT transition overlay */}
      <div className={`crt-transition ${crtActive ? 'active' : ''}`}>
        <div className="crt-scanline"></div>
        <div className="crt-text">
          Loading Portfolio<span className="crt-dots">...</span>
        </div>
      </div>

      <main className="window">
        <div className="titlebar">
          <div className="titlebar-buttons">
            <span className="btn btn-close"></span>
            <span className="btn btn-minimize"></span>
            <span className="btn btn-maximize"></span>
          </div>
          <h1 className="titlebar-title">
            visitor@wenhaohe — zsh — 80×24
          </h1>
        </div>

        <div className="terminal-body" ref={bodyRef}>
          <div className="terminal">
            <div className="ascii-art">
              {lines.map((line, i) =>
                line.isInput ? (
                  <p key={i} className={`output-line ${line.className}`}>
                    {line.text}
                  </p>
                ) : line.text === '<br>' ? (
                  <br key={i} />
                ) : (
                  <p
                    key={i}
                    className={`output-line ${line.className}`}
                    dangerouslySetInnerHTML={{ __html: line.text }}
                  />
                )
              )}
            </div>
          </div>

          {showCommand && (
            <div
              className="command"
              onClick={() => textareaRef.current?.focus()}
            >
              <textarea
                ref={textareaRef}
                aria-label="Terminal command"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
              />
              <div className="liner">
                <span>{input}</span>
                <b className="cursor">█</b>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
