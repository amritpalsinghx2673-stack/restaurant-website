import { useEffect } from 'react';

export interface ConfirmationState {
  title: string;
  desc: string;
  summary: string;
}

interface ConfirmModalProps {
  confirmation: ConfirmationState | null;
  onClose: () => void;
}

export function ConfirmModal({ confirmation, onClose }: ConfirmModalProps) {
  useEffect(() => {
    if (!confirmation) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [confirmation, onClose]);

  if (!confirmation) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      aria-describedby="confirm-modal-desc confirm-modal-body"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-lg bg-surface-container-lowest p-6 text-on-surface shadow-xl">
        <header className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 id="confirm-modal-title" className="font-headline text-title-lg text-on-surface">
              {confirmation.title}
            </h2>
            <p id="confirm-modal-desc" className="font-body text-body-sm text-on-surface-variant">
              {confirmation.desc}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        <div id="confirm-modal-body" className="mb-6 rounded bg-surface-container-low p-4">
          <p className="font-body text-body-md text-on-surface">{confirmation.summary}</p>
        </div>

        <footer className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-primary px-6 py-2.5 text-on-primary hover:bg-primary-container cursor-pointer"
          >
            <span className="font-label text-label-lg">Done</span>
          </button>
        </footer>
      </div>
    </div>
  );
}
