import { useRef, useState } from 'react';
import { BistroImage } from '../components/BistroImage';
import {
  IMAGES,
  MENU_ITEMS,
  PLATTERS,
  type PageView,
  type PlatterKey,
} from '../data/bistroData';

interface HomePageProps {
  selectedSeating: string;
  onSeatingChange: (seating: string) => void;
  onAddToCart: (id: string, name: string, price: number, openDrawer?: boolean) => void;
  onReserveSubmit: (summary: string) => void;
  onOpenPlatterInViewer: (key: PlatterKey) => void;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

const PLATTER_KEYS: PlatterKey[] = ['royal', 'festive', 'kadhi', 'sev'];
const MENU_CATEGORIES = [
  { id: 'all', label: 'All Dishes' },
  { id: 'thali', label: 'Thalis' },
  { id: 'curry', label: 'Curries' },
  { id: 'drink', label: 'Craft Drinks' },
] as const;
const TIME_SLOTS = ['6:00 PM', '7:30 PM', '8:15 PM', '9:00 PM'];

export function HomePage({
  selectedSeating,
  onSeatingChange,
  onAddToCart,
  onReserveSubmit,
  onOpenPlatterInViewer,
}: HomePageProps) {
  const [activePlatterKey, setActivePlatterKey] = useState<PlatterKey>('royal');
  const [isSpinning, setIsSpinning] = useState(true);
  const [isPointerHovering, setIsPointerHovering] = useState(false);
  const [tiltTransform, setTiltTransform] = useState('');
  const [sheenPos, setSheenPos] = useState({ x: 35, y: 30 });

  const [menuCategory, setMenuCategory] = useState<'all' | 'thali' | 'curry' | 'drink'>('all');
  const [addedItemId, setAddedItemId] = useState<string | null>(null);

  const [guests, setGuests] = useState('4 Guests');
  const [date, setDate] = useState('2026-12-13');
  const [selectedTime, setSelectedTime] = useState('7:30 PM');

  const tiltZoneRef = useRef<HTMLDivElement>(null);
  const activePlatter = PLATTERS[activePlatterKey];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = tiltZoneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 32;
    const rotateX = (0.5 - y) * 32;
    setIsPointerHovering(true);
    setTiltTransform(
      `rotateX(${rotateX.toFixed(1)}deg) rotateY(${rotateY.toFixed(1)}deg) scale(1.03)`
    );
    setSheenPos({
      x: Math.round(x * 100),
      y: Math.round(y * 100),
    });
  };

  const handlePointerLeave = () => {
    setIsPointerHovering(false);
    setTiltTransform('');
  };

  const handleToggleSpin = () => {
    const next = !isSpinning;
    setIsSpinning(next);
    if (!next) {
      setTiltTransform('rotateX(12deg) rotateY(-8deg)');
    } else {
      setTiltTransform('');
    }
  };

  const handleResetTilt = () => {
    setIsSpinning(false);
    setIsPointerHovering(false);
    setTiltTransform('rotateX(0deg) rotateY(0deg)');
    setSheenPos({ x: 35, y: 30 });
  };

  const handleQuickAdd = (id: string, name: string, price: number) => {
    onAddToCart(id, name, price);
    setAddedItemId(id);
    window.setTimeout(() => {
      setAddedItemId((prev) => (prev === id ? null : prev));
    }, 1100);
  };

  const filteredMenu = MENU_ITEMS.filter(
    (item) => menuCategory === 'all' || item.category === menuCategory
  );

  const shouldSpinClass = isSpinning && !isPointerHovering;

  return (
    <>
      {/* Centered Typographic Masthead + Interactive 3D Rotating Platter Stage */}
      <section
        id="platter-stage"
        className="mx-auto max-w-7xl px-gutter-md pt-12 pb-section lg:px-page-margin"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-3">
            Neighborhood Indian Bistro · Est. 2019
          </p>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance mb-5">
            Handcrafted Thalis, Served in Living Relief
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty mx-auto max-w-2xl mb-8">
            Slow-simmered regional curries, warm hand-rolled rotis, and saffron lassis arranged on
            hammered steel platters. Tilt, spin, and explore every katori in 3D before you order.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 text-on-primary shadow-sm transition-transform duration-state-change ease-state-change hover:bg-primary-container active:scale-95"
            >
              <span className="font-label text-label-lg">Order Platters Online</span>
            </a>
            <a
              href="#reserve"
              className="inline-flex items-center justify-center rounded-full bg-surface-container px-7 py-3.5 text-on-surface transition-colors duration-state-change ease-state-change hover:bg-surface-container-high active:scale-95"
            >
              <span className="font-label text-label-lg">Book an Evening Table</span>
            </a>
          </div>
        </div>

        {/* 3D Platter Stage Container */}
        <div className="mt-12 rounded-xl bg-surface-container-low p-6 md:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Interactive 3D Platter Turntable */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                <button
                  type="button"
                  aria-pressed={isSpinning}
                  onClick={handleToggleSpin}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 transition-colors duration-state-change cursor-pointer ${
                    isSpinning
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    360
                  </span>
                  <span className="font-label text-label-sm">
                    Auto-Rotate 3D: {isSpinning ? 'On' : 'Off'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleResetTilt}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-lowest px-4 py-2 text-on-surface transition-colors duration-state-change hover:bg-surface-container cursor-pointer"
                >
                  <span
                    className="material-symbols-outlined text-body-md text-primary"
                    aria-hidden="true"
                  >
                    center_focus_strong
                  </span>
                  <span className="font-label text-label-sm">Reset Angle</span>
                </button>

                <span className="font-label text-label-sm text-on-surface-variant px-2">
                  Move pointer over platter to tilt in 3D
                </span>
              </div>

              {/* 3D Perspective Stage */}
              <div
                ref={tiltZoneRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className="platter-scene relative flex h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] md:h-[440px] md:w-[440px] items-center justify-center cursor-grab active:cursor-grabbing"
              >
                {/* Grounded ambient shadow */}
                <div className="absolute bottom-4 h-12 w-72 rounded-full bg-on-surface/15 blur-xl pointer-events-none" />

                {/* 3D Platter Object */}
                <div
                  className={`platter-3d relative h-[290px] w-[290px] sm:h-[340px] sm:w-[340px] md:h-[400px] md:w-[400px] rounded-full shadow-2xl ${
                    shouldSpinClass ? 'is-spinning' : ''
                  }`}
                  style={shouldSpinClass ? undefined : { transform: tiltTransform }}
                >
                  {/* Metallic 3D Rim Depth */}
                  <div className="platter-depth-rim absolute inset-0 rounded-full bg-outline/30" />

                  {/* Main Platter Photo */}
                  <div className="relative h-full w-full overflow-hidden rounded-full bg-surface-container-lowest ring-4 ring-surface-container-lowest">
                    <BistroImage
                      src={activePlatter.img}
                      fallbackSrc={activePlatter.fallbackImg}
                      alt={`${activePlatter.title} 3D Platter`}
                      className="h-full w-full object-cover scale-110 transition-opacity duration-surface-enter"
                    />
                    <div
                      className="platter-sheen absolute inset-0 rounded-full"
                      style={
                        {
                          '--sheen-x': `${sheenPos.x}%`,
                          '--sheen-y': `${sheenPos.y}%`,
                        } as React.CSSProperties
                      }
                    />
                  </div>

                  {/* Floating 3D Callout Badges */}
                  <div className="platter-callout animate-float-soft absolute -top-2 right-6 rounded-full bg-surface-container-lowest px-3.5 py-1.5 shadow-md">
                    <span className="font-label text-label-sm text-on-surface">
                      {activePlatter.c1}
                    </span>
                  </div>
                  <div
                    className="platter-callout animate-float-soft absolute bottom-6 -left-4 rounded-full bg-surface-container-lowest px-3.5 py-1.5 shadow-md"
                    style={{ animationDelay: '1.2s' }}
                  >
                    <span className="font-label text-label-sm text-on-surface">
                      {activePlatter.c2}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Active Platter Details & Platter Switcher */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="rounded-md bg-surface-container-lowest p-6 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="inline-flex items-center rounded-full bg-tertiary px-3 py-1 font-label text-label-sm text-on-tertiary">
                    {activePlatter.tag}
                  </span>
                  <span className="font-mono text-title-lg text-primary tabular-nums">
                    ${activePlatter.price.toFixed(2)}
                  </span>
                </div>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">
                  {activePlatter.title}
                </h2>
                <p className="font-body text-body-md text-on-surface-variant mb-5">
                  {activePlatter.desc}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onAddToCart(
                        `${activePlatter.key}-platter`,
                        activePlatter.title,
                        activePlatter.price,
                        true
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-on-primary shadow-sm transition-transform duration-state-change hover:bg-primary-container active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      add_shopping_cart
                    </span>
                    <span className="font-label text-label-lg">Add Platter to Order</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenPlatterInViewer(activePlatterKey)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-surface-container px-4 py-3 text-on-surface transition-colors duration-state-change hover:bg-surface-container-high cursor-pointer"
                  >
                    <span
                      className="material-symbols-outlined text-title-md text-primary"
                      aria-hidden="true"
                    >
                      view_in_ar
                    </span>
                    <span className="font-label text-label-lg">3D Studio</span>
                  </button>
                </div>
              </div>

              {/* 4-Platter Selector Grid */}
              <div>
                <p className="font-label text-label-sm uppercase tracking-wider text-on-surface-variant mb-3">
                  Switch 3D Platter
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {PLATTER_KEYS.map((key) => {
                    const p = PLATTERS[key];
                    const isSelected = activePlatterKey === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActivePlatterKey(key)}
                        className={`flex items-center gap-3 rounded-md bg-surface-container-lowest p-3 text-left transition-transform duration-platter-tilt hover:-translate-y-0.5 cursor-pointer ${
                          isSelected ? 'ring-2 ring-primary' : ''
                        }`}
                      >
                        <BistroImage
                          src={p.img}
                          fallbackSrc={p.fallbackImg}
                          alt={p.title}
                          className="h-12 w-12 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-body text-label-lg text-on-surface truncate">
                            {p.shortLabel}
                          </p>
                          <p className="font-mono text-label-sm text-primary tabular-nums">
                            ${p.price.toFixed(2)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Menu & Online Ordering */}
      <section id="menu" className="bg-surface-container-low py-section">
        <div className="mx-auto max-w-7xl px-gutter-md lg:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-2">
                Kitchen &amp; Beverage Bar
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface">
                Menu &amp; Online Ordering
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Menu categories"
              className="inline-flex flex-wrap items-center gap-1 rounded-full bg-surface-container p-1"
            >
              {MENU_CATEGORIES.map((cat) => {
                const active = menuCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setMenuCategory(cat.id)}
                    className={`rounded-full px-5 py-2 transition-colors duration-state-change cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <span className="font-label text-label-lg">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {filteredMenu.map((item) => {
              const isJustAdded = addedItemId === item.id;
              return (
                <article
                  key={item.id}
                  className="flex h-full flex-col justify-between rounded-md bg-surface-container-lowest p-5 shadow-sm transition-transform duration-platter-tilt hover:-translate-y-1"
                >
                  <div>
                    <div
                      className={`mb-4 h-52 w-full overflow-hidden rounded ${
                        item.isDrinkContain ? 'bg-surface-container-lowest' : 'bg-surface-container-low'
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
                      <span className="font-mono text-mono-md text-primary tabular-nums shrink-0">
                        ${item.price.toFixed(2)}
                      </span>
                    </header>
                    <p className="font-body text-body-md text-on-surface-variant mb-4">
                      {item.description}
                    </p>
                  </div>
                  <footer className="flex items-center justify-between pt-3 border-t border-outline-variant/50">
                    <span
                      className={`font-label text-label-sm ${
                        item.metaTone === 'secondary' ? 'text-secondary' : 'text-tertiary'
                      }`}
                    >
                      {item.metaLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(item.id, item.title, item.price)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-on-primary transition-colors duration-state-change hover:bg-primary-container cursor-pointer"
                    >
                      <span className="font-label text-label-lg">
                        {isJustAdded ? 'Added' : 'Add to Order'}
                      </span>
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Story & Brick Dining Room */}
      <section id="story" className="mx-auto max-w-7xl px-gutter-md py-section lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-2">
              Inside The Arch Bistro
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-display-md text-on-surface mb-5">
              Brick Arches, Copper Hoods &amp; Shared Tables
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant mb-4">
              Set on a quiet corner behind three arched brick windows, our dining room pairs
              neighborhood bistro warmth with the generosity of a Gujarati family table.
            </p>
            <p className="font-body text-body-md text-on-surface-variant mb-6">
              From our open kitchen, whole spices are tempered to order in brass tadka pans, while
              rotis come off the tawa straight to your table.
            </p>
            <div className="grid grid-cols-2 gap-4 rounded-md bg-surface-container-low p-5">
              <div>
                <p className="font-mono text-title-lg text-primary tabular-nums">48 Seats</p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Indoor brick dining &amp; patio
                </p>
              </div>
              <div>
                <p className="font-mono text-title-lg text-primary tabular-nums">5 PM – 11 PM</p>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Tuesday through Sunday
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
            <div className="overflow-hidden rounded-t-full rounded-b-md bg-surface-container-low shadow-md">
              <BistroImage
                src={IMAGES.brickExterior.primary}
                fallbackSrc={IMAGES.brickExterior.fallback}
                alt="The Arch Bistro brick corner exterior at dusk"
                className="h-80 w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-md bg-surface-container-low shadow-md">
              <BistroImage
                src={IMAGES.diningInterior.primary}
                fallbackSrc={IMAGES.diningInterior.fallback}
                alt="Warm candlelit dining room and open copper kitchen at The Arch Bistro"
                className="h-80 w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Table Reservations */}
      <section id="reserve" className="bg-surface-container py-section">
        <div className="mx-auto max-w-4xl px-gutter-md lg:px-page-margin">
          <div className="rounded-lg bg-surface-container-lowest p-8 md:p-10 shadow-md">
            <div className="text-center mb-8">
              <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-2">
                Evening Dining
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">
                Reserve a Table
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Choose your party size and preferred seating time in the main brick dining room or
                sidewalk patio.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onReserveSubmit(`${guests} · ${date} at ${selectedTime} · ${selectedSeating}`);
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="res-guests"
                    className="block font-label text-label-sm text-on-surface-variant mb-1.5"
                  >
                    Party Size
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="2 Guests">2 Guests</option>
                    <option value="4 Guests">4 Guests</option>
                    <option value="6 Guests">6 Guests</option>
                    <option value="8 Guests (Feast Table)">8 Guests (Feast Table)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="res-date"
                    className="block font-label text-label-sm text-on-surface-variant mb-1.5"
                  >
                    Date
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-seating"
                    className="block font-label text-label-sm text-on-surface-variant mb-1.5"
                  >
                    Seating Area
                  </label>
                  <select
                    id="res-seating"
                    value={selectedSeating}
                    onChange={(e) => onSeatingChange(e.target.value)}
                    className="w-full rounded border border-outline-variant bg-surface-container-low px-3 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="Main Brick Dining Room">Main Brick Dining Room</option>
                    <option value="Chef's Copper Counter">Chef&apos;s Copper Counter</option>
                    <option value="Sidewalk Patio">Sidewalk Patio</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="block font-label text-label-sm text-on-surface-variant mb-2">
                  Available Seating Times
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {TIME_SLOTS.map((time) => {
                    const isSelected = selectedTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setSelectedTime(time)}
                        className={`rounded-full px-4 py-2 transition-colors duration-state-change cursor-pointer ${
                          isSelected
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                        }`}
                      >
                        <span className="font-mono text-mono-md tabular-nums">{time}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-center pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-on-primary shadow-sm transition-transform duration-state-change hover:bg-primary-container active:scale-95 cursor-pointer"
                >
                  <span className="font-label text-label-lg">Confirm Table</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
