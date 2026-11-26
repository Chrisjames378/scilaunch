import { Plus } from 'lucide-react';

interface NavbarProps {
  onOpenAddModal: () => void;
}

export function Navbar({ onOpenAddModal }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#07090E]/90 border-b border-slate-800/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400 rounded-md"
        >
          <span className="w-2.5 h-2.5 rounded-sm bg-teal-400 inline-block shrink-0" aria-hidden="true" />
          <span>
            Sci<span className="text-teal-400">Launch</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-400">
          <a
            href="#studio"
            className="hover:text-white hover:underline underline-offset-8 decoration-teal-400/60 transition-colors whitespace-nowrap shrink-0"
          >
            Pitch Studio
          </a>
          <a
            href="#embed"
            className="hover:text-white hover:underline underline-offset-8 decoration-teal-400/60 transition-colors whitespace-nowrap shrink-0"
          >
            Ad Banners
          </a>
          <a
            href="#academic"
            className="hover:text-white hover:underline underline-offset-8 decoration-teal-400/60 transition-colors whitespace-nowrap shrink-0"
          >
            Citations &amp; SEO
          </a>
          <a
            href="#directories"
            className="hover:text-white hover:underline underline-offset-8 decoration-teal-400/60 transition-colors whitespace-nowrap shrink-0"
          >
            Science Outlets
          </a>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>Add Your App</span>
          </button>
        </div>
      </div>
    </header>
  );
}
