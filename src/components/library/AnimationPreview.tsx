import { useEffect, useRef, useState } from "react";
import type { AnimationAsset } from "@/data/types";
import { cn } from "@/lib/utils";

export function AnimationPreview({
  kind,
  playKey,
}: {
  kind: AnimationAsset["preview"];
  playKey: number;
}) {
  if (kind === "magnetic-hover") return <MagneticHover />;
  if (kind === "ripple-click") return <RippleClick />;

  return (
    <div key={playKey} className="grid w-full place-items-center">
      {kind === "fade-up" && <FadeUp />}
      {kind === "blur-reveal" && <BlurReveal />}
      {kind === "shimmer-sweep" && <ShimmerSweep />}
      {kind === "floating-motion" && <FloatingMotion />}
      {kind === "scroll-reveal" && <ScrollReveal />}
      {kind === "text-gradient-flow" && <TextGradientFlow />}
      {kind === "tilt-card" && <TiltCard />}
      {kind === "glow-border" && <GlowBorder />}
      {kind === "lift-shadow" && <LiftShadow />}
      {kind === "press-scale" && <PressScale />}
      {kind === "shake-feedback" && <ShakeFeedback />}
      {kind === "burst-confetti" && <BurstConfetti />}
      {kind === "scale-in" && <ScaleIn />}
      {kind === "slide-in-side" && <SlideInSide />}
      {kind === "flip-in" && <FlipIn />}
      {kind === "parallax-drift" && <ParallaxDrift />}
      {kind === "stagger-grid" && <StaggerGrid />}
      {kind === "progress-bar" && <ProgressBar />}
      {kind === "dot-pulse" && <DotPulse />}
      {kind === "spinner-dash" && <SpinnerDash />}
      {kind === "wave-bars" && <WaveBars />}
      {kind === "typewriter" && <Typewriter />}
      {kind === "letter-cascade" && <LetterCascade />}
      {kind === "word-slide" && <WordSlide />}
      {kind === "gradient-pan" && <GradientPan />}
      {kind === "pulse-glow" && <PulseGlow />}
      {kind === "grid-drift" && <GridDrift />}
      {kind === "wipe-slide" && <WipeSlide />}
      {kind === "fade-zoom" && <FadeZoom />}
      {kind === "curtain-reveal" && <CurtainReveal />}
    </div>
  );
}

const bar = "h-2.5 rounded-full bg-foreground/15";

function FadeUp() {
  return (
    <div className="flex w-[180px] flex-col gap-2">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className={cn(bar, "opacity-0")}
          style={{
            width: `${100 - i * 18}%`,
            animation: `rise 600ms cubic-bezier(.32,.72,0,1) ${i * 120}ms forwards`,
          }}
        />
      ))}
    </div>
  );
}

function BlurReveal() {
  return (
    <p
      className="font-display text-[22px] font-semibold tracking-tight"
      style={{ animation: "blur-reveal 1100ms cubic-bezier(.32,.72,0,1) forwards" }}
    >
      Precision motion
    </p>
  );
}

function ShimmerSweep() {
  return (
    <div className="w-[190px] space-y-2">
      {[80, 100, 60].map((w, i) => (
        <div
          key={i}
          className="relative h-3 overflow-hidden rounded-full bg-foreground/10"
          style={{ width: `${w}%` }}
        >
          <span
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-foreground/25 to-transparent"
            style={{ animation: `pan-x 1800ms linear ${i * 160}ms infinite` }}
          />
        </div>
      ))}
    </div>
  );
}

function FloatingMotion() {
  return (
    <div className="flex items-end gap-4">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-8 rounded-xl bg-primary/80"
          style={{ animation: `float 3600ms ease-in-out ${i * 400}ms infinite` }}
        />
      ))}
    </div>
  );
}

function ScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry?.isIntersecting && setShown(true),
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid w-[190px] grid-cols-2 gap-2">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-12 rounded-md border border-border bg-surface transition-all duration-700"
          style={{
            transitionDelay: `${i * 90}ms`,
            opacity: shown ? 1 : 0,
            transform: shown ? "none" : "translateY(14px)",
          }}
        />
      ))}
    </div>
  );
}

function TextGradientFlow() {
  return (
    <p
      className="bg-clip-text font-display text-[22px] font-semibold tracking-tight text-transparent"
      style={{
        backgroundImage: "linear-gradient(90deg, var(--primary), var(--accent), var(--primary))",
        backgroundSize: "200% 100%",
        animation: "text-flow 4000ms linear infinite",
      }}
    >
      Gradient flow
    </p>
  );
}

function MagneticHover() {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <button
      ref={ref}
      type="button"
      onPointerMove={(event) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setOffset({
          x: (event.clientX - (rect.left + rect.width / 2)) * 0.4,
          y: (event.clientY - (rect.top + rect.height / 2)) * 0.4,
        });
      }}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      className="focus-ring rounded-full bg-primary px-5 py-2.5 text-[13px] font-medium text-primary-foreground"
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: "transform 400ms cubic-bezier(.32,.72,0,1)",
      }}
    >
      Hover me
    </button>
  );
}

function RippleClick() {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  return (
    <button
      type="button"
      onPointerDown={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const id = Date.now();
        setRipples((prev) => [
          ...prev,
          { id, x: event.clientX - rect.left, y: event.clientY - rect.top },
        ]);
        window.setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 900);
      }}
      className="focus-ring relative overflow-hidden rounded-md bg-foreground px-5 py-2.5 text-[13px] font-medium text-background"
    >
      Click me
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="pointer-events-none absolute size-3 rounded-full bg-background/40"
          style={{
            left: ripple.x - 6,
            top: ripple.y - 6,
            animation: "ripple 900ms ease-out forwards",
          }}
        />
      ))}
    </button>
  );
}
