import { IkeeLogo } from './IkeeLogo';

export function Footer() {
  return (
    <footer className="bg-[#050608] py-8 border-t border-[#2E3034]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <p className="font-body text-body-sm text-[#9A9B9F] flex items-center gap-2">
          <IkeeLogo className="h-3.5 w-auto text-white" />
          <span>© 2026 — Ikrame El Barbouchi</span>
        </p>
        <p className="font-label text-label-md uppercase text-[#A8A9AD]">
          Paris • Dubai • New York • Sydney
        </p>
        <p className="font-body text-body-sm text-[#9A9B9F]">
          <a
            href="mailto:elbarbouchikrame@gmail.com"
            className="hover:text-[#F5F5F7] transition-colors duration-200"
          >
            elbarbouchikrame@gmail.com
          </a>
          <span aria-hidden="true"> | </span>
          <a
            href="tel:+33768573068"
            className="hover:text-[#F5F5F7] transition-colors duration-200 tabular-nums"
          >
            +33 7 68 57 30 68
          </a>
        </p>
      </div>
    </footer>
  );
}
