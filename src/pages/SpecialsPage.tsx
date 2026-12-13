import { useState } from 'react';
import { BistroImage } from '../components/BistroImage';
import { IMAGES, SPECIAL_ITEMS, type PlatterKey } from '../data/bistroData';

interface SpecialsPageProps {
  onAddToCart: (id: string, name: string, price: number, openDrawer?: boolean) => void;
  onInspectIn3D: (key: PlatterKey) => void;
  onBookCounter: () => void;
}

const SPECIAL_TABS = [
  { id: 'all', label: 'All Specials' },
  { id: 'platters', label: 'Tasting Platters' },
  { id: 'bowls', label: 'Heirloom Bowls' },
  { id: 'pairings', label: 'Drink Pairings' },
] as const;

export function SpecialsPage({
  onAddToCart,
  onInspectIn3D,
  onBookCounter,
}: SpecialsPageProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'platters' | 'bowls' | 'pairings'>('all');
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleQuickAdd = (id: string, name: string, price: number, openDrawer = false) => {
    onAddToCart(id, name, price, openDrawer);
    setAddedId(id);
    window.setTimeout(() => {
      setAddedId((prev) => (prev === id ? null : prev));
    }, 1100);
  };

  const filteredSpecials = SPECIAL_ITEMS.filter(
    (item) => activeFilter === 'all' || item.filter === activeFilter
  );

  return (
    <>
      {/* Editorial Tasting Header + Featured Tasting Set */}
      <section className="mx-auto max-w-7xl px-gutter-md pt-12 pb-section lg:px-page-margin">
        <div className="max-w-3xl mb-10">
          <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-2">
            Winter Harvest · Limited Evening Service
          </p>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance mb-4">
            Chef&apos;s Special Menu
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Curated small-batch thalis, heirloom spice tadkas, and chilled saffron pairings prepared
            nightly at our open copper counter.
          </p>
        </div>

        {/* Featured Tasting Set Card */}
        <div className="rounded-xl bg-surface-container-low p-6 md:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 flex items-center justify-center">
              <div className="special-tilt relative w-full max-w-md overflow-hidden rounded-full bg-surface-container-lowest p-3 shadow-xl">
                <BistroImage
                  src={IMAGES.festiveThali.primary}
                  fallbackSrc={IMAGES.festiveThali.fallback}
                  alt="Festive Saffron Royal Thali Tasting"
                  className="aspect-square w-full rounded-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-full bg-tertiary px-3.5 py-1 font-label text-label-sm text-on-tertiary">
                  Chef&apos;s 3-Course Tasting
                </span>
                <span className="font-mono text-headline-md text-primary tabular-nums">
                  $38.00
                </span>
              </div>

              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                Festive Saffron Thali &amp; Mango Lassi Pairing
              </h2>

              <p className="font-body text-body-md text-on-surface-variant">
                Our flagship evening tasting: twelve hammered-steel katoris centered on
                cashew-saffron pulao, palak paneer, ruby beetroot raita, warm pooris, and pistachio
                halwa, served alongside an Alphonso mango lassi.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded bg-surface-container-lowest p-3.5">
                  <p className="font-label text-label-sm text-primary mb-0.5">Course I</p>
                  <p className="font-body text-body-sm text-on-surface">
                    Beetroot Raita &amp; Papad
                  </p>
                </div>
                <div className="rounded bg-surface-container-lowest p-3.5">
                  <p className="font-label text-label-sm text-primary mb-0.5">Course II</p>
                  <p className="font-body text-body-sm text-on-surface">
                    Saffron Pulao &amp; 12 Katoris
                  </p>
                </div>
                <div className="rounded bg-surface-container-lowest p-3.5">
                  <p className="font-label text-label-sm text-primary mb-0.5">Course III</p>
                  <p className="font-body text-body-sm text-on-surface">
                    Halwa &amp; Mango Lassi
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    handleQuickAdd('chef-tasting-set', 'Festive Saffron Tasting Set', 38.0, true)
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-on-primary shadow-sm transition-transform duration-state-change hover:bg-primary-container active:scale-95 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    add_shopping_cart
                  </span>
                  <span className="font-label text-label-lg">Add Tasting Set to Order</span>
                </button>

                <button
                  type="button"
                  onClick={() => onInspectIn3D('festive')}
                  className="inline-flex items-center gap-2 rounded-full bg-surface-container px-6 py-3.5 text-on-surface transition-colors duration-state-change hover:bg-surface-container-high cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-primary"
                    aria-hidden="true"
                  >
                    view_in_ar
                  </span>
                  <span className="font-label text-label-lg">Inspect in 3D</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seasonal Specials Grid */}
      <section id="specials-grid" className="bg-surface-container-low py-section">
        <div className="mx-auto max-w-7xl px-gutter-md lg:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-2">
                A La Carte Selections
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface">
                Tonight&apos;s Kitchen Specials
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Specials filter"
              className="inline-flex flex-wrap items-center gap-1 rounded-full bg-surface-container p-1"
            >
              {SPECIAL_TABS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`rounded-full px-5 py-2 transition-colors duration-state-change cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="font-label text-label-lg">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredSpecials.map((item) => {
              const isJustAdded = addedId === item.id;
              return (
                <article
                  key={item.id}
                  className={`flex h-full flex-col justify-between rounded-md p-5 shadow-sm transition-transform duration-platter-tilt hover:-translate-y-1 ${
                    item.isCounterBooking ? 'bg-surface-container' : 'bg-surface-container-lowest'
                  }`}
                >
                  <div>
                    <div
                      className={`mb-4 h-52 w-full overflow-hidden rounded ${
                        item.isDrinkContain
                          ? 'bg-surface-container-lowest'
                          : 'bg-surface-container-low'
                      }`}
                    >
                      <BistroImage
                        src={item.img}
                        fallbackSrc={item.fallbackImg}
                        alt={item.alt}
                        className={`h-full w-full ${
                          item.isDrinkContain ? 'object-contain p-2' : 'object-cover'
                        }`}
                      />
                    </div>
                    <header className="mb-2 flex items-start justify-between gap-2">
                      <h3 className="font-headline text-title-lg text-on-surface">{item.title}</h3>
                      {item.price !== undefined && (
                        <span className="font-mono text-mono-md text-primary tabular-nums shrink-0">
                          ${item.price.toFixed(2)}
                        </span>
                      )}
                    </header>
                    <p className="font-body text-body-md text-on-surface-variant mb-4">
                      {item.description}
                    </p>
                  </div>
                  <footer className="flex items-center justify-between pt-3 border-t border-outline-variant/50">
                    <span
                      className={`font-label text-label-sm ${
                        item.metaTone === 'secondary'
                          ? 'text-secondary'
                          : item.metaTone === 'primary'
                          ? 'text-primary'
                          : 'text-tertiary'
                      }`}
                    >
                      {item.metaLabel}
                    </span>

                    {item.isCounterBooking ? (
                      <button
                        type="button"
                        onClick={onBookCounter}
                        className="rounded-full bg-surface-container-lowest px-4 py-2 text-on-surface transition-colors duration-state-change hover:bg-surface-container-high cursor-pointer"
                      >
                        <span className="font-label text-label-lg">Book Counter</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(item.id, item.title, item.price ?? 0)}
                        className="rounded-full bg-primary px-4 py-2 text-on-primary transition-colors duration-state-change hover:bg-primary-container cursor-pointer"
                      >
                        <span className="font-label text-label-lg">
                          {isJustAdded ? 'Added' : 'Add to Order'}
                        </span>
                      </button>
                    )}
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
