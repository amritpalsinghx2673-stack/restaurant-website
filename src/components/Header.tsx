import type { PageView } from '../data/bistroData';

interface HeaderProps {
  currentPage: PageView;
  cartCount: number;
  onNavigate: (page: PageView, sectionId?: string) => void;
  onOpenCart: () => void;
}

export function Header({ currentPage, cartCount, onNavigate, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-gutter-md py-gutter-md lg:px-page-margin">
        <button
          type="button"
          onClick={() => onNavigate('home', 'top')}
          className="flex items-center gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded shrink-0 cursor-pointer"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              architecture
            </span>
          </span>
          <span className="font-headline text-title-lg text-on-surface whitespace-nowrap">
            The Arch Bistro
          </span>
        </button>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          <button
            type="button"
            onClick={() => onNavigate('viewer')}
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
              currentPage === 'viewer'
                ? 'text-primary border-b-2 border-primary pb-0.5'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            3D Platters
          </button>
          <button
            type="button"
            onClick={() => onNavigate('specials')}
            className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
              currentPage === 'specials'
                ? 'text-primary border-b-2 border-primary pb-0.5'
                : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Chef&apos;s Specials
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'menu')}
            className="font-label text-label-lg text-on-surface-variant whitespace-nowrap shrink-0 transition-colors duration-state-change hover:text-primary cursor-pointer"
          >
            Menu &amp; Order
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'story')}
            className="font-label text-label-lg text-on-surface-variant whitespace-nowrap shrink-0 transition-colors duration-state-change hover:text-primary cursor-pointer"
          >
            Our Story
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'reserve')}
            className="font-label text-label-lg text-on-surface-variant whitespace-nowrap shrink-0 transition-colors duration-state-change hover:text-primary cursor-pointer"
          >
            Reservations
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 rounded-full bg-surface-container px-4 sm:px-5 py-2.5 text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container-high active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
              shopping_bag
            </span>
            <span className="font-label text-label-lg tabular-nums">Order ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home', 'reserve')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-primary px-6 py-2.5 text-on-primary shadow-sm transition-transform duration-state-change ease-state-change hover:bg-primary-container active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Reserve a Table</span>
          </button>
        </div>
      </div>

      {/* Compact Mobile Navigation Strip */}
      <div className="flex md:hidden items-center justify-center gap-5 border-t border-outline-variant/60 px-gutter-md py-2 bg-surface-container-low/70 overflow-x-auto">
        <button
          type="button"
          onClick={() => onNavigate('home', 'top')}
          className={`font-label text-label-sm whitespace-nowrap shrink-0 ${
            currentPage === 'home' ? 'text-primary font-semibold' : 'text-on-surface-variant'
          }`}
        >
          Home
        </button>
        <button
          type="button"
          onClick={() => onNavigate('viewer')}
          className={`font-label text-label-sm whitespace-nowrap shrink-0 ${
            currentPage === 'viewer' ? 'text-primary font-semibold' : 'text-on-surface-variant'
          }`}
        >
          3D Platters
        </button>
        <button
          type="button"
          onClick={() => onNavigate('specials')}
          className={`font-label text-label-sm whitespace-nowrap shrink-0 ${
            currentPage === 'specials' ? 'text-primary font-semibold' : 'text-on-surface-variant'
          }`}
        >
          Chef&apos;s Specials
        </button>
        <button
          type="button"
          onClick={() => onNavigate('home', 'reserve')}
          className="font-label text-label-sm text-on-surface-variant whitespace-nowrap shrink-0"
        >
          Reserve
        </button>
      </div>
    </header>
  );
}
