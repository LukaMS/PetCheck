import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Cat, CircleCheck, Dog, Info, X } from 'lucide-react';
import type { Level, SpeciesId } from '../data/types';

/* ---------- Snake icon (lucide has no snake), drawn in the same stroke style ---------- */
export function SnakeIcon({ size = 24, strokeWidth = 2 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 19c2.5 0 3-3 5.5-3s3 3 5.5 3 3-3 5-3" />
      <path d="M19 16c1.5-1 2-3 1-4.5S16.5 10 15 9.5 12.5 7.5 13 6" />
      <circle cx="15.5" cy="4.5" r="2" />
      <path d="M17.4 4.2 20 3.5" />
    </svg>
  );
}

export function SpeciesIcon({ species, size = 24 }: { species: SpeciesId; size?: number }) {
  if (species === 'dog') return <Dog size={size} aria-hidden="true" />;
  if (species === 'cat') return <Cat size={size} aria-hidden="true" />;
  return <SnakeIcon size={size} />;
}

export function PetAvatar({ species, large = false }: { species: SpeciesId; large?: boolean }) {
  return (
    <span className={`pet-avatar ${species}${large ? ' lg' : ''}`}>
      <SpeciesIcon species={species} size={large ? 36 : 26} />
    </span>
  );
}

export function LevelTag({ level }: { level: Level }) {
  const text = level === 'red' ? 'Go now' : level === 'amber' ? 'Book soon' : 'Keep watching';
  return <span className={`tag tag-${level}`}>{text}</span>;
}

export function Disclaimer() {
  return (
    <p className="disclaimer">
      <Info size={15} aria-hidden="true" /> PetCheck gives guidance only. It is not a diagnosis and does not replace your vet.
    </p>
  );
}

/* ---------- Modal ---------- */
export function Modal({ title, onClose, children, footer, labelId = 'modal-title' }: { title: string; onClose: () => void; children: ReactNode; footer?: ReactNode; labelId?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const first = ref.current?.querySelector<HTMLElement>('input, select, textarea, button:not([data-close])');
    first?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby={labelId} ref={ref}>
        <div className="modal-head">
          <h2 id={labelId}>{title}</h2>
          <button className="btn btn-ghost btn-icon" onClick={onClose} aria-label="Close" data-close>
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

/* ---------- Toasts ---------- */
const ToastCtx = createContext<(msg: string) => void>(() => {});
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);
  const show = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className="toast-wrap" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div className="toast" key={t.id}>
            <CircleCheck size={18} aria-hidden="true" /> {t.msg}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}
export const useToast = () => useContext(ToastCtx);
