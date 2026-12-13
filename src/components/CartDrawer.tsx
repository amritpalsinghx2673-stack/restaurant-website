import { useEffect } from 'react';
import type { CartItem } from '../data/bistroData';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onCheckout: (subtotal: number) => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onCheckout,
}: CartDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-on-surface/40"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col justify-between bg-surface-container-lowest p-6 text-on-surface shadow-2xl">
        <div className="flex-1 overflow-y-auto pr-1">
          <header className="mb-6 flex items-center justify-between border-b border-outline-variant pb-4">
            <h2 id="cart-drawer-title" className="font-headline text-title-lg text-on-surface">
              Your Order Bag
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close order bag"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          {items.length === 0 ? (
            <p className="font-body text-body-md text-on-surface-variant">
              Your order bag is empty. Add a platter or drink from the menu.
            </p>
          ) : (
            <div className="space-y-4">
              {items.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded bg-surface-container-low p-3"
                >
                  <div>
                    <p className="font-body text-title-md text-on-surface">{item.name}</p>
                    <p className="font-mono text-body-sm text-primary tabular-nums">
                      ${(item.price * item.qty).toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => onUpdateQty(idx, -1)}
                      className="h-7 w-7 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-mono text-body-md tabular-nums w-5 text-center">
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => onUpdateQty(idx, 1)}
                      className="h-7 w-7 rounded-full bg-surface-container text-on-surface hover:bg-surface-container-high cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border-t border-outline-variant pt-4 space-y-4 mt-4">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-on-surface-variant">Subtotal</span>
            <span className="font-mono text-title-lg text-on-surface tabular-nums">
              ${subtotal.toFixed(2)}
            </span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => onCheckout(subtotal)}
            className="w-full rounded-full bg-primary py-3.5 text-on-primary shadow-sm transition-colors duration-state-change hover:bg-primary-container disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <span className="font-label text-label-lg">Place Pickup Order</span>
          </button>
        </div>
      </div>
    </div>
  );
}
