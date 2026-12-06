import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import {
  REPAIR_ISSUES,
  REPAIR_STEPS,
  SERVICE_TYPES,
  buildWhatsAppUrl,
} from '../data/helixData';

const DUST_PARTICLES = Array.from({ length: 16 }, (_, idx) => ({
  id: idx,
  left: `${((idx * 17 + 7) % 94) + 3}%`,
  duration: `${10 + (idx % 6) * 2.5}s`,
  delay: `${-(idx * 1.4)}s`,
  size: `${3 + (idx % 4) * 1.5}px`,
}));

interface BookingSummary {
  name: string;
  model: string;
  issue: string;
  serviceType: string;
  whatsappHref: string;
  messageText: string;
}

export function RepairSection() {
  const [name, setName] = useState('');
  const [model, setModel] = useState('');
  const [issue, setIssue] = useState(REPAIR_ISSUES[0]);
  const [serviceType, setServiceType] = useState(SERVICE_TYPES[0]);
  const [booking, setBooking] = useState<BookingSummary | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedModel = model.trim();
    if (!trimmedName || !trimmedModel) return;

    const messageText = `Repair request\nName: ${trimmedName}\nModel: ${trimmedModel}\nIssue: ${issue}\nType: ${serviceType}`;
    setBooking({
      name: trimmedName,
      model: trimmedModel,
      issue,
      serviceType,
      messageText,
      whatsappHref: buildWhatsAppUrl(messageText),
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!booking) return;
    try {
      await navigator.clipboard.writeText(booking.messageText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="service"
      className="relative flex min-h-[88vh] items-center overflow-hidden px-6 py-24 text-[#f3ecdc] md:px-[6vw]"
      style={{
        background: 'linear-gradient(160deg, #233a2d 0%, #0f1512 100%)',
      }}
    >
      {/* Subtle floating gold dust atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {DUST_PARTICLES.map((particle) => (
          <i
            key={particle.id}
            className="dust-particle absolute block rounded-full bg-[#c8a15a]"
            style={{
              left: particle.left,
              width: particle.size,
              height: particle.size,
              animationDuration: particle.duration,
              animationDelay: particle.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[1140px] grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-[5vw]">
        <div>
          <p className="mb-4 text-[11px] font-medium tracking-[0.35em] text-[#c8a15a] uppercase">
            Craft &amp; service
          </p>
          <h2
            className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.04]"
            style={{ textWrap: 'balance' }}
          >
            Repair, done right.
          </h2>
          <p className="mt-5 max-w-[440px] text-[15px] leading-[1.68] text-[#a9b3a8]">
            Cracked screen, weak battery or charging trouble? Tell us your model and the issue. We
            reply on WhatsApp with a price and turnaround time.
          </p>

          <ul className="mt-7 grid gap-2.5 text-sm text-[#f3ecdc]/85">
            {REPAIR_STEPS.map((step, index) => (
              <li key={step} className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#c8a15a] tabular-nums">
                  0{index + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border border-[#c8a15a]/35 bg-[#0f1512]/80 p-7 backdrop-blur-sm">
          {booking ? (
            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.25em] text-[#c8a15a] uppercase">
                  Request prepared
                </p>
                <h3 className="mt-1 font-display text-3xl font-medium text-[#f3ecdc]">
                  Ready to send on WhatsApp
                </h3>
                <p className="mt-1.5 text-sm text-[#a9b3a8]">
                  Review your repair details below and open WhatsApp to get a quick quote.
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-3 border-y border-[#c8a15a]/20 py-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#a9b3a8] uppercase">Name</dt>
                  <dd className="mt-0.5 text-[#f3ecdc]">{booking.name}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#a9b3a8] uppercase">Model</dt>
                  <dd className="mt-0.5 text-[#f3ecdc]">{booking.model}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#a9b3a8] uppercase">Issue</dt>
                  <dd className="mt-0.5 text-[#f3ecdc]">{booking.issue}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-[0.16em] text-[#a9b3a8] uppercase">Type</dt>
                  <dd className="mt-0.5 text-[#f3ecdc]">{booking.serviceType}</dd>
                </div>
              </dl>

              <div className="flex flex-col gap-3 sm:flex-row">
                <a
                  href={booking.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#c8a15a] px-5 py-3.5 text-xs font-medium tracking-[0.18em] text-[#1b1608] uppercase transition-colors hover:bg-[#d8b46f]"
                >
                  <span>Open WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 border border-[#c8a15a]/45 px-4 py-3.5 text-xs font-medium tracking-[0.16em] text-[#f3ecdc] uppercase transition-colors hover:border-[#c8a15a]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#c8a15a]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setBooking(null)}
                className="text-xs tracking-[0.16em] text-[#a9b3a8] underline-offset-4 hover:text-[#f3ecdc] hover:underline uppercase"
              >
                Edit request details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div>
                <label
                  htmlFor="repair-name"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.2em] text-[#c8a15a] uppercase"
                >
                  Your name
                </label>
                <input
                  id="repair-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  className="w-full border border-[#c8a15a]/40 bg-[#0f1512] px-3.5 py-3 text-[15px] text-[#f3ecdc] placeholder:text-[#a9b3a8]/60 focus:border-[#c8a15a] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="repair-model"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.2em] text-[#c8a15a] uppercase"
                >
                  Phone model
                </label>
                <input
                  id="repair-model"
                  type="text"
                  required
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="e.g. Samsung S23, iPhone 13"
                  className="w-full border border-[#c8a15a]/40 bg-[#0f1512] px-3.5 py-3 text-[15px] text-[#f3ecdc] placeholder:text-[#a9b3a8]/60 focus:border-[#c8a15a] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="repair-issue"
                    className="mb-1.5 block text-[11px] font-medium tracking-[0.2em] text-[#c8a15a] uppercase"
                  >
                    Issue
                  </label>
                  <select
                    id="repair-issue"
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    className="w-full border border-[#c8a15a]/40 bg-[#0f1512] px-3.5 py-3 text-[15px] text-[#f3ecdc] focus:border-[#c8a15a] focus:outline-none"
                  >
                    {REPAIR_ISSUES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="repair-service-type"
                    className="mb-1.5 block text-[11px] font-medium tracking-[0.2em] text-[#c8a15a] uppercase"
                  >
                    Service type
                  </label>
                  <select
                    id="repair-service-type"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="w-full border border-[#c8a15a]/40 bg-[#0f1512] px-3.5 py-3 text-[15px] text-[#f3ecdc] focus:border-[#c8a15a] focus:outline-none"
                  >
                    {SERVICE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full cursor-pointer border border-[#c8a15a] bg-[#c8a15a] px-6 py-3.5 text-xs font-medium tracking-[0.2em] text-[#1b1608] uppercase transition-colors hover:bg-[#d8b46f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a15a]"
              >
                Send on WhatsApp
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
