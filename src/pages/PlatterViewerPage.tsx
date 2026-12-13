import { useEffect, useRef, useState } from 'react';
import { BistroImage } from '../components/BistroImage';
import { IMAGES, PLATTERS, type PlatterKey } from '../data/bistroData';

interface PlatterViewerPageProps {
  initialPlatter?: PlatterKey;
  onAddCustomizedOrder: (items: Array<{ id: string; name: string; price: number }>) => void;
}

const PLATTER_KEYS: PlatterKey[] = ['royal', 'festive', 'kadhi', 'sev'];

const HOTSPOT_POSITIONS = [
  'top-[12%] left-[44%]',
  'top-[46%] left-[14%]',
  'bottom-[16%] right-[24%]',
];

const SPICE_LEVELS = ['Mild', 'Medium', 'Fiery'] as const;

const DRINK_PAIRINGS = [
  {
    id: 'mango-lassi',
    name: 'Saffron Mango Lassi',
    shortName: 'Mango Lassi',
    price: 7.5,
    img: IMAGES.mangoLassi.primary,
    fallbackImg: IMAGES.mangoLassi.fallback,
  },
  {
    id: 'spiced-chaas',
    name: 'Herbed Spiced Chaas',
    shortName: 'Spiced Chaas',
    price: 6.0,
    img: IMAGES.spicedChaas.primary,
    fallbackImg: IMAGES.spicedChaas.fallback,
  },
];

export function PlatterViewerPage({
  initialPlatter = 'royal',
  onAddCustomizedOrder,
}: PlatterViewerPageProps) {
  const [currentKey, setCurrentKey] = useState<PlatterKey>(initialPlatter);
  const [currentHotspot, setCurrentHotspot] = useState(0);
  const [selectedSpice, setSelectedSpice] = useState<(typeof SPICE_LEVELS)[number]>('Medium');
  const [selectedDrink, setSelectedDrink] = useState<(typeof DRINK_PAIRINGS)[number] | null>(null);

  const [pitch, setPitch] = useState(22);
  const [yaw, setYaw] = useState(-8);
  const [zoom, setZoom] = useState(1);
  const [activePreset, setActivePreset] = useState<'bistro' | 'top' | 'relief' | null>('bistro');
  const [isTurntable, setIsTurntable] = useState(false);
  const [isExploded, setIsExploded] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);

  useEffect(() => {
    setCurrentKey(initialPlatter);
    setCurrentHotspot(0);
  }, [initialPlatter]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      dragStartRef.current = { x: e.clientX, y: e.clientY };
      setYaw((prev) => Math.max(-35, Math.min(35, prev + dx * 0.25)));
      setPitch((prev) => Math.max(-20, Math.min(45, prev - dy * 0.25)));
    };

    const handlePointerUp = () => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;
      setIsDragging(false);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  const platter = PLATTERS[currentKey];
  const hotspot = platter.hotspots[currentHotspot] ?? platter.hotspots[0];

  const sheenX = Math.round(Math.max(10, Math.min(90, 50 + yaw * 1.1)));
  const sheenY = Math.round(Math.max(10, Math.min(90, 50 - pitch * 1.1)));

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('.hotspot-pin')) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setIsTurntable(false);
    setActivePreset(null);
  };

  const handlePresetClick = (preset: 'bistro' | 'top' | 'relief') => {
    setIsTurntable(false);
    setActivePreset(preset);
    if (preset === 'top') {
      setPitch(0);
      setYaw(0);
    } else if (preset === 'bistro') {
      setPitch(22);
      setYaw(-8);
    } else if (preset === 'relief') {
      setPitch(38);
      setYaw(14);
    }
  };

  const handleAddOrder = () => {
    const itemsToAdd = [
      {
        id: `${currentKey}-${selectedSpice.toLowerCase()}`,
        name: `${platter.title} (${selectedSpice})`,
        price: platter.price,
      },
    ];
    if (selectedDrink) {
      itemsToAdd.push({
        id: selectedDrink.id,
        name: selectedDrink.name,
        price: selectedDrink.price,
      });
    }
    onAddCustomizedOrder(itemsToAdd);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-gutter-md py-8 lg:px-page-margin">
      {/* Compact Page Title & Platter Switcher Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="font-label text-label-sm uppercase tracking-widest text-primary mb-1">
            Interactive Culinary Studio
          </p>
          <h1 className="font-display text-headline-lg-mobile md:text-display-md text-on-surface">
            3D Platter Viewer
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Select 3D platter"
          className="inline-flex flex-wrap items-center gap-1 rounded-full bg-surface-container p-1"
        >
          {PLATTER_KEYS.map((key) => {
            const p = PLATTERS[key];
            const active = currentKey === key;
            return (
              <button
                key={key}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setCurrentKey(key);
                  setCurrentHotspot(0);
                }}
                className={`rounded-full px-4 py-2 transition-colors duration-state-change cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="font-label text-label-lg">{p.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 12-Column 3D Viewer + Tasting Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: 3D Orbit Stage (7 cols) */}
        <section
          aria-label="Interactive 3D Platter Canvas"
          className="lg:col-span-7 rounded-xl bg-surface-container-low p-6 shadow-sm"
        >
          {/* Top Camera Controls & Telemetry */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handlePresetClick('bistro')}
                className={`rounded-full px-3.5 py-1.5 transition-colors duration-state-change cursor-pointer ${
                  activePreset === 'bistro' && !isTurntable
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                }`}
              >
                <span className="font-label text-label-sm">45° Bistro</span>
              </button>
              <button
                type="button"
                onClick={() => handlePresetClick('top')}
                className={`rounded-full px-3.5 py-1.5 transition-colors duration-state-change cursor-pointer ${
                  activePreset === 'top' && !isTurntable
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                }`}
              >
                <span className="font-label text-label-sm">Top-Down</span>
              </button>
              <button
                type="button"
                onClick={() => handlePresetClick('relief')}
                className={`rounded-full px-3.5 py-1.5 transition-colors duration-state-change cursor-pointer ${
                  activePreset === 'relief' && !isTurntable
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                }`}
              >
                <span className="font-label text-label-sm">Low Relief</span>
              </button>
              <button
                type="button"
                aria-pressed={isTurntable}
                onClick={() => setIsTurntable((prev) => !prev)}
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 transition-colors duration-state-change cursor-pointer ${
                  isTurntable
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-body-md ${
                    isTurntable ? 'text-on-primary' : 'text-primary'
                  }`}
                  aria-hidden="true"
                >
                  360
                </span>
                <span className="font-label text-label-sm">Turntable</span>
              </button>
            </div>

            <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
              Pitch {Math.round(pitch)}° · Yaw {Math.round(yaw)}° · {zoom.toFixed(2)}x
            </span>
          </div>

          {/* Interactive Drag-to-Orbit 3D Stage */}
          <div
            onPointerDown={handleStagePointerDown}
            className="viewer-stage relative flex h-[430px] md:h-[490px] w-full items-center justify-center overflow-hidden rounded-lg bg-surface-container/60 cursor-grab active:cursor-grabbing"
          >
            {/* Grounded table shadow */}
            <div className="absolute bottom-8 h-14 w-80 rounded-full bg-on-surface/20 blur-2xl pointer-events-none" />

            {/* 3D Platter */}
            <div
              className={`viewer-platter relative h-[290px] w-[290px] sm:h-[330px] sm:w-[330px] md:h-[390px] md:w-[390px] rounded-full shadow-2xl ${
                isExploded ? 'is-exploded' : ''
              } ${isDragging ? 'is-dragging' : ''} ${isTurntable ? 'is-turntable' : ''}`}
              style={
                isTurntable
                  ? undefined
                  : {
                      transform: `rotateX(${pitch.toFixed(0)}deg) rotateY(${yaw.toFixed(
                        0
                      )}deg) scale(${zoom.toFixed(2)})`,
                    }
              }
            >
              <div className="viewer-rim absolute inset-0 rounded-full bg-outline/35" />

              <div className="relative h-full w-full overflow-hidden rounded-full bg-surface-container-lowest ring-4 ring-surface-container-lowest">
                <BistroImage
                  src={platter.img}
                  fallbackSrc={platter.fallbackImg}
                  alt={`${platter.title} 3D View`}
                  className="h-full w-full object-cover scale-110 select-none pointer-events-none"
                />
                <div
                  className="viewer-sheen absolute inset-0 rounded-full"
                  style={
                    {
                      '--sx': `${sheenX}%`,
                      '--sy': `${sheenY}%`,
                    } as React.CSSProperties
                  }
                />
              </div>

              {/* Clickable 3D Hotspot Pins */}
              {[0, 1, 2].map((idx) => {
                const active = currentHotspot === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentHotspot(idx)}
                    aria-label={`Inspect dish ${idx + 1}: ${platter.hotspots[idx].name}`}
                    className={`viewer-pin hotspot-pin absolute ${
                      HOTSPOT_POSITIONS[idx]
                    } inline-flex h-8 w-8 items-center justify-center rounded-full shadow-lg cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary ring-2 ring-surface-container-lowest'
                        : 'bg-surface-container-lowest text-on-surface ring-2 ring-primary hover:bg-primary hover:text-on-primary'
                    }`}
                  >
                    <span className="font-mono text-label-sm tabular-nums">{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            {/* Subtle Drag Hint */}
            <div className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-surface-container-lowest/90 px-3 py-1 shadow-sm pointer-events-none">
              <span className="material-symbols-outlined text-body-sm text-primary" aria-hidden="true">
                drag_pan
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">
                Drag to orbit · Click pins 1–3 to inspect
              </span>
            </div>
          </div>

          {/* Bottom Zoom & 3D Relief Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <label
                htmlFor="zoom-slider"
                className="font-label text-label-sm text-on-surface-variant"
              >
                Zoom
              </label>
              <input
                id="zoom-slider"
                type="range"
                min="0.85"
                max="1.25"
                step="0.05"
                value={zoom}
                onChange={(e) => {
                  setZoom(Number(e.target.value));
                  setIsTurntable(false);
                }}
                className="w-36 accent-primary cursor-pointer"
              />
            </div>

            <button
              type="button"
              aria-pressed={isExploded}
              onClick={() => setIsExploded((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 transition-colors duration-state-change cursor-pointer ${
                isExploded
                  ? 'bg-tertiary text-on-tertiary'
                  : 'bg-surface-container-lowest text-on-surface hover:bg-surface-container'
              }`}
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                layers
              </span>
              <span className="font-label text-label-sm">
                3D Pin Relief: {isExploded ? 'Raised' : 'Flat'}
              </span>
            </button>
          </div>
        </section>

        {/* Right: Dish Inspector & Customizer (5 cols) */}
        <aside className="lg:col-span-5 flex flex-col gap-5">
          {/* Platter Header Card */}
          <div className="rounded-md bg-surface-container-lowest p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="inline-flex items-center rounded-full bg-tertiary px-3 py-1 font-label text-label-sm text-on-tertiary">
                {platter.tag}
              </span>
              <span className="font-mono text-title-lg text-primary tabular-nums">
                ${platter.price.toFixed(2)}
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-2">
              {platter.title}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">{platter.desc}</p>
          </div>

          {/* Active Hotspot Dish Detail */}
          <div className="rounded-md bg-surface-container-low p-6">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-primary">
                Inspecting Pin {currentHotspot + 1}
              </span>
              <span className="font-label text-label-sm text-tertiary">{hotspot.diet}</span>
            </div>
            <h3 className="font-headline text-title-lg text-on-surface mb-1">{hotspot.name}</h3>
            <p className="font-body text-body-md text-on-surface-variant">{hotspot.notes}</p>
          </div>

          {/* Spice & Drink Pairing Customizer */}
          <div className="rounded-md bg-surface-container-lowest p-6 shadow-sm space-y-5">
            <div>
              <span className="block font-label text-label-sm text-on-surface-variant mb-2">
                Kitchen Spice Level
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {SPICE_LEVELS.map((level) => {
                  const active = selectedSpice === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setSelectedSpice(level)}
                      className={`rounded-full px-4 py-1.5 transition-colors duration-state-change cursor-pointer ${
                        active
                          ? 'bg-primary text-on-primary'
                          : 'bg-surface-container text-on-surface hover:bg-surface-container-high'
                      }`}
                    >
                      <span className="font-label text-label-sm">{level}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block font-label text-label-sm text-on-surface-variant mb-2">
                Pair with a Craft Drink
              </span>
              <div className="grid grid-cols-2 gap-3">
                {DRINK_PAIRINGS.map((drink) => {
                  const active = selectedDrink?.id === drink.id;
                  return (
                    <button
                      key={drink.id}
                      type="button"
                      onClick={() =>
                        setSelectedDrink((prev) => (prev?.id === drink.id ? null : drink))
                      }
                      className={`flex items-center gap-2.5 rounded bg-surface-container-low p-2.5 text-left transition-colors duration-state-change hover:bg-surface-container cursor-pointer ${
                        active ? 'ring-2 ring-primary' : ''
                      }`}
                    >
                      <BistroImage
                        src={drink.img}
                        fallbackSrc={drink.fallbackImg}
                        alt={drink.name}
                        className="h-10 w-10 rounded object-contain bg-surface-container-lowest p-0.5 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-body text-label-sm text-on-surface truncate">
                          {drink.shortName}
                        </p>
                        <p className="font-mono text-label-sm text-primary tabular-nums">
                          +${drink.price.toFixed(2)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddOrder}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-on-primary shadow-sm transition-transform duration-state-change hover:bg-primary-container active:scale-95 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_bag
              </span>
              <span className="font-label text-label-lg">Add Customized Platter to Order</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
