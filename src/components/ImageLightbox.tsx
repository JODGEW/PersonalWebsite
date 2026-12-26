'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

interface LightboxState {
  /** `trigger` gets focus back when the lightbox closes. */
  open: (src: string, title: string, trigger: HTMLElement) => void;
}

const LightboxContext = createContext<LightboxState>({ open: () => {} });

export function useLightbox() {
  return useContext(LightboxContext);
}

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const [shot, setShot] = useState<{ src: string; title: string } | null>(null);

  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const open = useCallback((src: string, title: string, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setShot({ src, title });
    document.body.style.overflow = 'hidden';
  }, []);

  const close = useCallback(() => {
    setShot(null);
    document.body.style.overflow = '';
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!shot) return;
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') close();
      // The close button is the only control in the dialog, so Tab stays on it.
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shot, close]);

  return (
    <LightboxContext.Provider value={{ open }}>
      {children}
      {shot && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={shot.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="lightbox-panel">
            <div className="lightbox-title">{shot.title}</div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot.src} alt={shot.title} />
            <button ref={closeRef} className="lightbox-close" aria-label="Close" onClick={close}>
              ×
            </button>
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}
