import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  IPHONE_STAGE1_REAR_URI,
  IPHONE_STAGE2_PLATE_URI,
  IPHONE_STAGE3_SPECS_URI,
  buildWhatsAppUrl,
} from '../data/helixData';
import { VolumetricSmokeCanvas } from './VolumetricSmokeCanvas';

const STAGE_INDICES = [
  { id: '01', label: 'Phone', progress: 0.0 },
  { id: '02', label: 'Fog & Platform', progress: 0.34 },
  { id: '03', label: 'Specifications', progress: 0.80 },
  { id: '04', label: 'Acquire', progress: 0.98 },
];

// Soft-feathered mask regions matching each complete callout (+ dot, connector line, badge) on 1680x980
const SPEC_REVEAL_LAYERS = [
  {
    id: 'cosmic-orange',
    label: 'Cosmic Orange finish badge',
    range: [0.36, 0.47] as [number, number],
    mask: 'radial-gradient(ellipse 14.5% 8.5% at 50.0% 8.5%, #000 66%, transparent 100%)',
  },
  {
    id: 'camera',
    label: 'Camera specification',
    range: [0.44, 0.55] as [number, number],
    mask: 'radial-gradient(ellipse 16.5% 11.5% at 70.4% 25.5%, #000 66%, transparent 100%)',
  },
  {
    id: 'body-design',
    label: 'Body Design specification',
    range: [0.52, 0.63] as [number, number],
    mask: 'radial-gradient(ellipse 16.0% 11.5% at 29.8% 37.7%, #000 66%, transparent 100%)',
  },
  {
    id: 'display',
    label: 'Display specification',
    range: [0.60, 0.71] as [number, number],
    mask: 'radial-gradient(ellipse 16.5% 11.5% at 70.4% 46.9%, #000 66%, transparent 100%)',
  },
  {
    id: 'processor',
    label: 'Processor specification',
    range: [0.68, 0.79] as [number, number],
    mask: 'radial-gradient(ellipse 17.5% 11.5% at 28.4% 59.2%, #000 66%, transparent 100%)',
  },
  {
    id: 'weight',
    label: 'Weight specification',
    range: [0.76, 0.87] as [number, number],
    mask: 'radial-gradient(ellipse 18.5% 11.5% at 72.5% 66.4%, #000 66%, transparent 100%)',
  },
];

export function HeroShowcase() {
  const containerRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Silky spring synchronized bidirectionally with scroll (reverses smoothly on scroll-up)
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.7,
    restDelta: 0.0003,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (latest < 0.16) setActiveStage(0);
    else if (latest < 0.42) setActiveStage(1);
    else if (latest < 0.90) setActiveStage(2);
    else setActiveStage(3);
  });

  const scrollToStage = (targetProgress: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: sectionTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  // Unified single-shot stage progression (0.0px phone size/corner/lens change across all stages):
  // 1) Stage 1 (transparent background outside phone): stays crisp until fog & podium surround it, then gently lets front smoke curl over
  const stage1Opacity = useTransform(smoothProgress, [0.16, 0.36], [1, 0]);
  // 2) Stage 2 Plate: emerging fog, spotlight & podium matched 100% identically to Stage 3 (minus spec cards)
  const stage2PlateOpacity = useTransform(smoothProgress, [0.04, 0.34, 0.88, 0.95], [0, 1, 1, 0]);
  // 3) Final Stage 3 pass blends seamlessly after all 6 specs are visible
  const stage3BaseOpacity = useTransform(smoothProgress, [0.88, 0.95], [0, 1]);

  // Individual spec opacity transforms (continuous one-by-one crossfade)
  const spec0Opacity = useTransform(smoothProgress, SPEC_REVEAL_LAYERS[0].range, [0, 1]);
  const spec1Opacity = useTransform(smoothProgress, SPEC_REVEAL_LAYERS[1].range, [0, 1]);
  const spec2Opacity = useTransform(smoothProgress, SPEC_REVEAL_LAYERS[2].range, [0, 1]);
  const spec3Opacity = useTransform(smoothProgress, SPEC_REVEAL_LAYERS[3].range, [0, 1]);
  const spec4Opacity = useTransform(smoothProgress, SPEC_REVEAL_LAYERS[4].range, [0, 1]);
  const spec5Opacity = useTransform(smoothProgress, SPEC_REVEAL_LAYERS[5].range, [0, 1]);
  const specOpacities = [
    spec0Opacity,
    spec1Opacity,
    spec2Opacity,
    spec3Opacity,
    spec4Opacity,
    spec5Opacity,
  ];

  // Full-screen studio lighting sweep & rim glow (0 at start so only phone on pure #000 is visible)
  const studioGlowOpacity = useTransform(smoothProgress, [0.06, 0.40, 0.90], [0, 0.72, 1]);
  const spotlightScale = useTransform(smoothProgress, [0.06, 0.90], [0.84, 1.16]);

  // Initial scroll prompt (visible only at start, fades cleanly away)
  const scrollPromptOpacity = useTransform(smoothProgress, [0, 0.08], [1, 0]);

  // Final Buy CTA fades in cleanly at the end of the reveal
  const ctaOpacity = useTransform(smoothProgress, [0.88, 0.97], [0, 1]);
  const ctaY = useTransform(smoothProgress, [0.88, 0.97], [14, 0]);

  const buyNowHref = buildWhatsAppUrl(
    'Hi, I want to buy the iPhone 17 Pro Max (512 GB, Cosmic Orange). Please share price and availability.'
  );

  return (
    <section
      id="rv"
      ref={containerRef}
      className={
        shouldReduceMotion ? 'relative bg-black text-white' : 'relative h-[420vh] bg-black text-white'
      }
    >
      <div
        className={
          shouldReduceMotion
            ? 'relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black'
            : 'sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-black'
        }
      >
        {/* Full-Screen Animated Volumetric Smoke & Studio Dust Canvas (100vw x 100svh) */}
        <VolumetricSmokeCanvas progress={smoothProgress} layer="background" />

        {/* Full-Screen Atmospheric Studio Lighting Sweep */}
        <motion.div
          aria-hidden="true"
          style={
            shouldReduceMotion
              ? { opacity: 0.85, scale: 1 }
              : { opacity: studioGlowOpacity, scale: spotlightScale }
          }
          className="pointer-events-none absolute inset-0 z-0 origin-center"
        >
          <div
            className="h-full w-full"
            style={{
              background:
                'radial-gradient(ellipse 76% 64% at 50% 50%, rgba(235, 126, 48, 0.14) 0%, rgba(200, 161, 90, 0.04) 42%, transparent 74%)',
            }}
          />
        </motion.div>

        {/* Full-Screen Pixel-Locked 3-Stage 16:9 Showcase with 4-Edge Soft Gradient Masking */}
        <div className="relative z-10 flex h-full w-full items-center justify-center">
          <div
            className="relative aspect-[1680/980] w-[min(100vw,calc(100svh*1680/980))]"
            style={{
              maskImage:
                'linear-gradient(to bottom, transparent 0%, #000 6%, #000 92%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, #000 6%, #000 92%, transparent 100%)',
            }}
          >
            <div
              className="relative h-full w-full"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, #000 5%, #000 95%, transparent 100%)',
              }}
            >
              {/* Stage 2 Plate: Seamless studio lighting, podium, and smoke matched identically to Stage 3 */}
              {!shouldReduceMotion && (
                <motion.img
                  src={IPHONE_STAGE2_PLATE_URI}
                  alt="iPhone 17 Pro Max on illuminated studio pedestal with volumetric smoke"
                  style={{ opacity: stage2PlateOpacity }}
                  className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                />
              )}

              {/* Stage 1: Clean Rear Phone against pure #000 black background */}
              {!shouldReduceMotion && (
                <motion.img
                  src={IPHONE_STAGE1_REAR_URI}
                  alt="iPhone 17 Pro Max in Cosmic Orange, rear view"
                  style={{ opacity: stage1Opacity }}
                  className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                />
              )}

              {/* Stage 3 Spec Layers: Each spec materializes one by one onto the exact same frozen scene */}
              {!shouldReduceMotion &&
                SPEC_REVEAL_LAYERS.map((spec, index) => (
                  <motion.img
                    key={spec.id}
                    src={IPHONE_STAGE3_SPECS_URI}
                    alt={spec.label}
                    style={{
                      opacity: specOpacities[index],
                      maskImage: spec.mask,
                      WebkitMaskImage: spec.mask,
                    }}
                    className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                  />
                ))}

              {/* Stage 3 Final Unified Pass */}
              <motion.img
                src={IPHONE_STAGE3_SPECS_URI}
                alt="iPhone 17 Pro Max Cosmic Orange full specifications showcase"
                style={shouldReduceMotion ? { opacity: 1 } : { opacity: stage3BaseOpacity }}
                className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
              />
            </div>
          </div>

          {/* Right Edge Interactive Stage Indicator */}
          <div
            aria-label="Reveal stage progress"
            className="hidden md:flex flex-col items-end gap-3 absolute right-6 lg:right-[3.5vw] top-1/2 -translate-y-1/2 z-30"
          >
            {STAGE_INDICES.map((stage, idx) => {
              const isCurrent = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => scrollToStage(stage.progress)}
                  className={`group flex items-center gap-2.5 text-right transition-colors ${
                    isCurrent ? 'text-[#f4c991]' : 'text-white/35 hover:text-white/75'
                  }`}
                >
                  <span
                    className={`text-[10px] tracking-[0.2em] uppercase transition-opacity ${
                      isCurrent ? 'opacity-90' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {stage.label}
                  </span>
                  <span className="font-sans text-xs font-medium tabular-nums">{stage.id}</span>
                  <span
                    aria-hidden="true"
                    className={`block w-px transition-all duration-300 ${
                      isCurrent ? 'h-5 bg-[#f4c991]' : 'h-2.5 bg-white/25'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Seamless full-screen top & bottom ambient vignette so edges melt into #000000 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-black via-black/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-black via-black/50 to-transparent"
        />

        {/* Subtle foreground floor mist linking the podium seamlessly across the full viewport width */}
        <VolumetricSmokeCanvas progress={smoothProgress} layer="foreground" />

        {/* Bottom Area: Initial Scroll Cue + Final Revealed Buy CTA */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 mx-auto flex w-full max-w-[700px] flex-col items-center justify-end px-4 text-center md:bottom-6">
          {!shouldReduceMotion && (
            <motion.div
              style={{ opacity: scrollPromptOpacity }}
              className="pointer-events-none absolute inset-x-0 bottom-1 flex flex-col items-center gap-1.5"
            >
              <span className="text-[10px] font-medium tracking-[0.28em] text-[#c8a15a] uppercase">
                Scroll to reveal
              </span>
              <span className="block h-5 w-px bg-gradient-to-b from-[#c8a15a] to-transparent" />
            </motion.div>
          )}

          <motion.div
            style={shouldReduceMotion ? { opacity: 1 } : { opacity: ctaOpacity, y: ctaY }}
            className={`flex flex-wrap items-center justify-center gap-3.5 ${
              activeStage === 3 || shouldReduceMotion ? 'pointer-events-auto' : 'pointer-events-none'
            }`}
          >
            <a
              href={buyNowHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-b from-[#f4c991] to-[#c9884a] py-1.5 pr-6 pl-1.5 text-sm font-medium tracking-[0.06em] text-[#2a1604] shadow-[0_10px_30px_rgba(0,0,0,0.7)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4c991]"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#2a1604] text-[#f4c991]">
                <ArrowRight className="h-4 w-4" />
              </span>
              <span>Buy now</span>
            </a>
            <a
              href="#shop"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-white/90 uppercase backdrop-blur-sm transition-colors hover:border-[#c8a15a] hover:text-[#c8a15a]"
            >
              Collection
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
