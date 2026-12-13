import type { PageView } from '../data/bistroData';

interface FooterProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low py-10">
      <div className="mx-auto flex max-w-7xl flex-col md:flex-row items-start md:items-center justify-between gap-6 px-gutter-md lg:px-page-margin">
        <div>
          <p className="font-headline text-title-lg text-on-surface mb-1">The Arch Bistro</p>
          <p className="font-body text-body-sm text-on-surface-variant">
            136 Mercer Corner · Open Tue–Sun, 5:00 PM – 11:00 PM
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('home', 'top')}
            className="font-label text-label-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('viewer')}
            className="font-label text-label-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            3D Platters
          </button>
          <button
            type="button"
            onClick={() => onNavigate('specials')}
            className="font-label text-label-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Chef&apos;s Specials
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'menu')}
            className="font-label text-label-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Online Order
          </button>
          <button
            type="button"
            onClick={() => onNavigate('home', 'reserve')}
            className="font-label text-label-sm text-on-surface-variant hover:text-primary cursor-pointer"
          >
            Reservations
          </button>
          <span className="font-mono text-label-sm text-on-surface-variant tabular-nums">
            (555) 234-8910
          </span>
        </div>
      </div>
    </footer>
  );
}
