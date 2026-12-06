import { useEffect, useState } from 'react';
import { LOGO_DATA_URI } from '../data/helixData';

export function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(Math.max(y / maxScroll, 0), 1) : 0);

      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 160);
        lastY = y;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 z-50 h-[3px] w-full origin-left bg-gradient-to-r from-[#c8a15a] to-[#f3dca0] transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-transform duration-300 ease-out ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
        style={{
          background: 'linear-gradient(180deg, rgba(15, 21, 18, 0.94) 0%, rgba(15, 21, 18, 0) 100%)',
        }}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-6 py-3.5 md:px-[5vw]">
          <a
            href="#rv"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-medium tracking-[0.28em] text-[#c8a15a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a15a]"
          >
            <img
              src={LOGO_DATA_URI}
              alt="Helix Nova mark"
              className="h-9 w-auto drop-shadow-[0_0_8px_rgba(200,161,90,0.4)]"
            />
            <span>HELIX NOVA</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 text-xs font-medium tracking-[0.18em] text-[#f3ecdc]/85 uppercase md:flex"
          >
            <a
              href="#rv"
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-[#c8a15a] hover:text-[#c8a15a]"
            >
              Flagship
            </a>
            <a
              href="#why"
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-[#c8a15a] hover:text-[#c8a15a]"
            >
              Craft
            </a>
            <a
              href="#shop"
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-[#c8a15a] hover:text-[#c8a15a]"
            >
              Collection
            </a>
            <a
              href="#service"
              className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors hover:border-[#c8a15a] hover:text-[#c8a15a]"
            >
              Service
            </a>
          </nav>

          <a
            href="#service"
            className="shrink-0 whitespace-nowrap border border-[#c8a15a] px-5 py-2.5 text-xs font-medium tracking-[0.18em] text-[#c8a15a] uppercase transition-colors duration-200 hover:bg-[#c8a15a] hover:text-[#1b1608] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a15a]"
          >
            Book repair
          </a>
        </div>
      </header>
    </>
  );
}
