import { MessageCircle } from 'lucide-react';
import { LOGO_DATA_URI, buildWhatsAppUrl } from '../data/helixData';

export function Footer() {
  const quickChatHref = buildWhatsAppUrl('Hi, I need help with a mobile accessory or repair.');

  return (
    <>
      <footer className="border-t border-[#c8a15a]/25 bg-[#0f1512] px-6 py-12 text-center text-xs leading-relaxed text-[#a9b3a8]">
        <div className="mb-4 flex flex-col items-center justify-center gap-2 font-display text-xl tracking-[0.28em] text-[#c8a15a]">
          <img
            src={LOGO_DATA_URI}
            alt="Helix Nova logo"
            className="h-16 w-auto drop-shadow-[0_0_8px_rgba(200,161,90,0.4)]"
          />
          <span>HELIX NOVA</span>
        </div>
        <p className="tabular-nums">
          Kuniyil Kadav, near Calicut, Bustop, Atholi, Kozhikode, Keralam 673315 · Open daily 10 AM – 9 PM ·{' '}
          <a
            href="tel:+918089848792"
            className="transition-colors hover:text-[#c8a15a]"
          >
            +918089848792
          </a>
        </p>
        <p className="mt-4 text-[#a9b3a8]/75">© Helix Nova</p>
      </footer>

      <a
        href={quickChatHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed right-5 bottom-5 z-30 grid h-13 w-13 place-items-center rounded-full bg-[#25d366] text-[#052e16] shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25d366]"
      >
        <MessageCircle className="h-6 w-6 fill-current" />
      </a>
    </>
  );
}
