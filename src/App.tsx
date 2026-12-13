import { useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { ConfirmModal, type ConfirmationState } from './components/ConfirmModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import type { CartItem, PageView, PlatterKey } from './data/bistroData';
import { HomePage } from './pages/HomePage';
import { PlatterViewerPage } from './pages/PlatterViewerPage';
import { SpecialsPage } from './pages/SpecialsPage';

const DEFAULT_CART: CartItem[] = [
  { id: 'royal-thali', name: 'Royal Gujarati Thali', price: 28.0, qty: 1 },
  { id: 'mango-lassi', name: 'Saffron Mango Lassi', price: 7.5, qty: 1 },
];

const CART_STORAGE_KEY = 'arch_bistro_cart_v1';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [viewerPlatter, setViewerPlatter] = useState<PlatterKey>('royal');
  const [selectedSeating, setSelectedSeating] = useState('Main Brick Dining Room');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_CART;
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  const navigate = (page: PageView, sectionId?: string) => {
    setCurrentPage(page);
    if (sectionId) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          if (sectionId === 'top') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          } else {
            const el = document.getElementById(sectionId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addToCart = (id: string, name: string, price: number, openDrawer = false) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { id, name, price, qty: 1 }];
    });
    if (openDrawer) {
      setIsCartOpen(true);
    }
  };

  const addMultipleToCart = (items: Array<{ id: string; name: string; price: number }>) => {
    setCart((prev) => {
      const next = [...prev];
      for (const incoming of items) {
        const idx = next.findIndex((i) => i.id === incoming.id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        } else {
          next.push({ ...incoming, qty: 1 });
        }
      }
      return next;
    });
    setIsCartOpen(true);
  };

  const updateCartQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleCheckout = (subtotal: number) => {
    setIsCartOpen(false);
    setCart([]);
    setConfirmation({
      title: 'Pickup Order Sent to Kitchen',
      desc: 'Ready in 20–25 minutes at The Arch Bistro counter.',
      summary: `Order Total: $${subtotal.toFixed(2)} · 136 Mercer Corner`,
    });
  };

  const handleReservationSubmit = (summary: string) => {
    setConfirmation({
      title: 'Table Reserved',
      desc: 'We look forward to hosting you at The Arch Bistro.',
      summary,
    });
  };

  const handleOpenPlatterInViewer = (key: PlatterKey) => {
    setViewerPlatter(key);
    navigate('viewer');
  };

  const handleBookCounter = () => {
    setSelectedSeating("Chef's Copper Counter");
    navigate('home', 'reserve');
  };

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Header
        currentPage={currentPage}
        cartCount={totalCount}
        onNavigate={navigate}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            selectedSeating={selectedSeating}
            onSeatingChange={setSelectedSeating}
            onAddToCart={addToCart}
            onReserveSubmit={handleReservationSubmit}
            onOpenPlatterInViewer={handleOpenPlatterInViewer}
            onNavigate={navigate}
          />
        )}

        {currentPage === 'specials' && (
          <SpecialsPage
            onAddToCart={addToCart}
            onInspectIn3D={handleOpenPlatterInViewer}
            onBookCounter={handleBookCounter}
          />
        )}

        {currentPage === 'viewer' && (
          <PlatterViewerPage
            initialPlatter={viewerPlatter}
            onAddCustomizedOrder={addMultipleToCart}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateCartQty}
        onCheckout={handleCheckout}
      />

      <ConfirmModal
        confirmation={confirmation}
        onClose={() => setConfirmation(null)}
      />
    </div>
  );
}
