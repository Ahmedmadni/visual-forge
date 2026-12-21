import { useEffect, useRef, useState } from "react";
import type { AnimationAsset } from "@/data/types";
import { cn } from "@/lib/utils";
import { studioMotionFrames } from "@/data/studio-motion";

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
       {kind === "border-trace" && <BorderTrace />}
       {kind === "icon-orbit" && <IconOrbit />}
       {kind === "toggle-morph" && <ToggleMorph />}
       {kind === "radial-menu" && <RadialMenu />}
       {kind === "mask-reveal" && <MaskReveal />}
       {kind === "elastic-stack" && <ElasticStack />}
       {kind === "horizontal-scrub" && <HorizontalScrub />}
       {kind === "sticky-counter" && <StickyCounter />}
       {kind === "orbital-loader" && <OrbitalLoader />}
       {kind === "liquid-meter" && <LiquidMeter />}
       {kind === "text-split" && <TextSplit />}
       {kind === "kinetic-underline" && <KineticUnderline />}
       {kind === "glyph-wave" && <GlyphWave />}
       {kind === "highlight-sweep" && <HighlightSweep />}
       {kind === "line-mirror" && <LineMirror />}
       {kind === "character-shutter" && <CharacterShutter />}
       {kind === "text-glitch" && <TextGlitch />}
       {kind === "word-wheel" && <WordWheel />}
       {kind === "ink-bleed" && <InkBleed />}
       {kind === "outline-fill" && <OutlineFill />}
       {kind === "cursor-spotlight" && <CursorSpotlight />}
       {kind === "shockwave-ring" && <ShockwaveRing />}
       {kind === "cube-flip" && <CubeFlip />}
       {kind === "scroll-progress" && <ScrollProgressLine />}
       {kind === "morph-dots" && <MorphDots />}
       {kind === "marquee-strip" && <MarqueeStrip />}
       {kind === "grid-pulse" && <GridPulse />}
      {kind === "svg-path-draw" && <SvgPathDraw />}
      {kind === "spring-field" && <SpringField />}
      {kind === "scroll-camera-zoom" && <ScrollCameraZoom />}
      {kind === "scene-fold-3d" && <SceneFold3D />}
      {kind === "helix-loader" && <HelixLoader />}
      {kind === "variable-stretch" && <VariableStretch />}
      {kind === "path-follow-badge" && <PathFollowBadge />}
      {kind === "chromatic-focus" && <ChromaticFocus />}
       {kind === "iris-wipe" && <IrisWipe />}
       {kind === "aurora-ribbons" && <AuroraRibbons />}
       {kind === "contour-wave" && <ContourWave />}
       {kind === "panel-stack" && <PanelStack />}
       {kind === "pixel-dissolve" && <PixelDissolve />}
      {kind === "login-astronaut-pull" && <LoginAstronautPull />}
      {kind === "login-moto-delivery" && <LoginMotoDelivery />}
      {kind === "login-car-arrival" && <LoginCarArrival />}
      {kind === "login-plane-banner" && <LoginPlaneBanner />}
      {kind === "login-robot-peek" && <LoginRobotPeek />}
      {kind === "login-door-open" && <LoginDoorOpen />}
      {kind === "login-spotlight-stage" && <LoginSpotlightStage />}
      {kind === "login-paper-plane" && <LoginPaperPlane />}
      {kind === "breathing-dots" && <BreathingDots />}
      {kind === "cascade-tiles" && <CascadeTiles />}
      {kind === "neon-flicker" && <NeonFlicker />}
      {kind === "pendulum-swing" && <PendulumSwing />}
      {kind === "radar-sweep" && <RadarSweep />}
      {kind === "stretch-letters" && <StretchLetters />}
      {kind === "depth-blur" && <DepthBlur />}
      {kind === "snap-back" && <SnapBack />}
      {kind === "tilt-glare" && <TiltGlare />}
      {kind === "magnetic-snap" && <MagneticSnap />}
      {kind === "unfold-letter" && <UnfoldLetter />}
      {kind === "stack-fan" && <StackFan />}
      {kind === "ring-fill" && <RingFill />}
      {kind === "blur-focus-words" && <BlurFocusWords />}
      {kind === "drifting-embers" && <DriftingEmbers />}
      {kind === "slide-overlap" && <SlideOverlap />}
      {kind === "ink-rise" && <InkRise />}
      {kind === "aperture-open" && <ApertureOpen />}
      {kind === "ribbon-drop" && <RibbonDrop />}
      {kind === "soft-land" && <SoftLand />}
    </div>
  );
}

const bar = "h-2.5 rounded-full bg-foreground/15";

function MotionStyles() {
  return <style>{Object.entries(studioMotionFrames).map(([key, frames]) => `@keyframes catalog-${key}{${frames}}`).join("")}</style>;
}

function InkRise() {
  return <div><MotionStyles /><p dir="rtl" className="font-display text-2xl font-bold" style={{ letterSpacing: 0, animation: "catalog-ink-rise 1000ms cubic-bezier(.22,1,.36,1) both" }}>أفكار تترك أثرًا</p></div>;
}

function ApertureOpen() {
  return <div><MotionStyles /><div className="grid size-32 place-items-center rounded-xl bg-primary text-primary-foreground" style={{ animation: "catalog-aperture-open 1200ms ease-in-out both" }}><span className="size-16 rounded-full border-[12px] border-primary-foreground/50" /></div></div>;
}

function RibbonDrop() {
  return <div className="flex gap-2"><MotionStyles />{["01", "02", "03"].map((label, index) => <span key={label} className="grid h-24 w-12 place-items-center rounded-b-xl border border-border bg-surface font-mono text-primary" style={{ animation: `catalog-ribbon-drop 900ms cubic-bezier(.22,1,.36,1) ${index * 100}ms both` }}>{label}</span>)}</div>;
}

function SoftLand() {
  return <div><MotionStyles /><div className="rounded-2xl border border-border bg-surface px-7 py-4 text-center shadow-sm" style={{ animation: "catalog-soft-land 1100ms ease-out both" }}><span className="mx-auto mb-2 grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">✓</span><b dir="rtl">وصلت فكرتك</b></div></div>;
}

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

function TiltCard() {
  return (
    <div
      className="grid h-24 w-36 place-items-center rounded-lg border border-border bg-surface font-mono text-[10px] text-muted-foreground"
      style={{ animation: "tilt-sway 3200ms ease-in-out infinite" }}
    >
      3D Tilt
    </div>
  );
}

function GlowBorder() {
  return (
    <div
      className="grid h-16 w-36 place-items-center rounded-lg border border-primary/40 bg-surface font-mono text-[10px] text-primary"
      style={{ animation: "glow-pulse 2200ms ease-in-out infinite" }}
    >
      Glow
    </div>
  );
}

function LiftShadow() {
  return (
    <div
      className="grid h-16 w-36 place-items-center rounded-lg border border-border bg-surface font-mono text-[10px] text-muted-foreground"
      style={{ animation: "lift-drift 2600ms ease-in-out infinite" }}
    >
      Lift
    </div>
  );
}

function PressScale() {
  return (
    <button
      type="button"
      className="focus-ring rounded-md bg-primary px-5 py-2.5 text-[13px] font-medium text-primary-foreground"
      style={{ animation: "press-pop 1600ms cubic-bezier(.32,.72,0,1) infinite" }}
    >
      Press
    </button>
  );
}

function ShakeFeedback() {
  return (
    <div
      className="flex items-center gap-2 rounded-md border border-destructive/50 bg-surface px-4 py-2.5 font-mono text-[11px] text-destructive"
      style={{ animation: "shake-x 1400ms ease-in-out infinite" }}
    >
      Invalid input
    </div>
  );
}

function BurstConfetti() {
  const particles = [
    { x: -46, y: -34, c: "bg-primary" },
    { x: 42, y: -40, c: "bg-accent" },
    { x: -30, y: 30, c: "bg-accent" },
    { x: 48, y: 26, c: "bg-primary" },
    { x: 0, y: -52, c: "bg-foreground/60" },
    { x: -52, y: 0, c: "bg-foreground/60" },
  ];
  return (
    <div className="relative grid place-items-center">
      <span className="grid size-10 place-items-center rounded-full bg-primary font-mono text-[10px] text-primary-foreground">
        ✓
      </span>
      {particles.map((p, i) => (
        <span
          key={i}
          className={cn("absolute size-2 rounded-full", p.c)}
          style={{
            ["--bx" as string]: `${p.x}px`,
            ["--by" as string]: `${p.y}px`,
            animation: `burst-out 1400ms ease-out ${i * 60}ms infinite`,
          }}
        />
      ))}
    </div>
  );
}

function ScaleIn() {
  return (
    <div
      className="grid h-20 w-32 place-items-center rounded-lg bg-primary font-mono text-[10px] text-primary-foreground"
      style={{ animation: "scale-in 1400ms cubic-bezier(.32,.72,0,1) infinite alternate" }}
    >
      Scale In
    </div>
  );
}

function SlideInSide() {
  return (
    <div className="flex w-[180px] flex-col gap-2">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-2"
          style={{ animation: `slide-in-side 1600ms cubic-bezier(.32,.72,0,1) ${i * 180}ms infinite alternate` }}
        >
          <span className="size-2 rounded-full bg-primary" />
          <span className={cn(bar, "flex-1")} />
        </div>
      ))}
    </div>
  );
}

function FlipIn() {
  return (
    <div
      className="grid h-20 w-32 place-items-center rounded-lg border border-border bg-surface font-display text-sm font-semibold"
      style={{ animation: "flip-in 1800ms cubic-bezier(.32,.72,0,1) infinite alternate" }}
    >
      Flip
    </div>
  );
}

function ParallaxDrift() {
  return (
    <div className="relative h-24 w-40 overflow-hidden rounded-lg border border-border bg-surface-muted">
      <span
        className="absolute inset-x-6 top-8 h-10 rounded-full bg-primary/15"
        style={{ ["--py" as string]: "-6px", animation: "parallax-layers 3000ms ease-in-out infinite" }}
      />
      <span
        className="absolute inset-x-12 top-12 h-8 rounded-full bg-primary/35"
        style={{ ["--py" as string]: "-14px", animation: "parallax-layers 3000ms ease-in-out infinite" }}
      />
      <span
        className="absolute inset-x-20 top-16 h-6 rounded-full bg-primary"
        style={{ ["--py" as string]: "-24px", animation: "parallax-layers 3000ms ease-in-out infinite" }}
      />
    </div>
  );
}

function StaggerGrid() {
  return (
    <div className="grid w-[160px] grid-cols-3 gap-1.5">
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <span
          key={i}
          className="aspect-square rounded bg-primary/70"
          style={{ animation: `scale-in 2000ms cubic-bezier(.32,.72,0,1) ${i * 110}ms infinite alternate` }}
        />
      ))}
    </div>
  );
}

function ProgressBar() {
  return (
    <div className="w-[190px]">
      <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
        <span
          className="block h-full rounded-full bg-primary"
          style={{ animation: "progress-fill 2400ms cubic-bezier(.32,.72,0,1) infinite" }}
        />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[8px] text-muted-foreground">
        <span>SCROLL</span>
        <span>100%</span>
      </div>
    </div>
  );
}

function DotPulse() {
  return (
    <div className="flex items-center gap-2">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-3 rounded-full bg-primary"
          style={{ animation: `dot-pulse 1200ms ease-in-out ${i * 160}ms infinite` }}
        />
      ))}
    </div>
  );
}

function SpinnerDash() {
  return (
    <svg width="44" height="44" viewBox="0 0 44 44" className="text-primary">
      <circle
        cx="22"
        cy="22"
        r="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="113"
        style={{ animation: "spinner-dash 1600ms ease-in-out infinite", transformOrigin: "center" }}
      />
    </svg>
  );
}

function WaveBars() {
  return (
    <div className="flex h-12 items-center gap-1.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="h-full w-1.5 rounded-full bg-primary"
          style={{ animation: `wave-bars 1100ms ease-in-out ${i * 120}ms infinite` }}
        />
      ))}
    </div>
  );
}

function Typewriter() {
  return (
    <p className="flex items-center font-mono text-[15px] font-medium">
      <span
        className="inline-block overflow-hidden whitespace-nowrap"
        style={{ animation: "typewriter-text 2600ms steps(18) infinite alternate" }}
      >
        Ship faster today
      </span>
      <span
        className="ms-0.5 inline-block h-4 w-[2px] bg-primary"
        style={{ animation: "typewriter-caret 800ms step-end infinite" }}
      />
    </p>
  );
}

function LetterCascade() {
  return (
    <p className="font-display text-[22px] font-semibold tracking-tight">
      {"Cascade".split("").map((ch, i) => (
        <span
          key={i}
          className="inline-block"
          style={{ animation: `letter-cascade 1800ms cubic-bezier(.32,.72,0,1) ${i * 70}ms infinite alternate` }}
        >
          {ch}
        </span>
      ))}
    </p>
  );
}

function WordSlide() {
  return (
    <p className="flex items-baseline gap-1.5 font-display text-[20px] font-semibold tracking-tight">
      Build
      <span className="relative inline-block h-[1.3em] w-24 overflow-hidden align-baseline text-primary">
        <span
          className="absolute inset-x-0 flex flex-col"
          style={{ animation: "word-slide 3600ms cubic-bezier(.32,.72,0,1) infinite" }}
        >
          {["faster", "smarter", "cleaner", "faster"].map((w, i) => (
            <span key={i} className="h-[1.3em] leading-[1.3em]">
              {w}
            </span>
          ))}
        </span>
      </span>
    </p>
  );
}

function GradientPan() {
  return (
    <div
      className="h-20 w-44 rounded-lg"
      style={{
        backgroundImage:
          "linear-gradient(120deg, var(--primary), var(--accent), var(--primary))",
        backgroundSize: "220% 220%",
        animation: "gradient-pan 4200ms ease-in-out infinite",
      }}
    />
  );
}

function PulseGlow() {
  return (
    <div className="relative grid place-items-center">
      <span
        className="absolute size-16 rounded-full bg-primary/30 blur-md"
        style={{ animation: "pulse-glow 2000ms ease-in-out infinite" }}
      />
      <span className="relative size-8 rounded-full bg-primary" />
    </div>
  );
}

function GridDrift() {
  return (
    <div
      className="h-20 w-44 rounded-lg border border-border"
      style={{
        backgroundImage:
          "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        animation: "grid-drift 2600ms linear infinite",
      }}
    />
  );
}

function WipeSlide() {
  return (
    <div className="relative h-20 w-44 overflow-hidden rounded-lg border border-border bg-surface">
      <div className="grid h-full place-items-center font-mono text-[10px] text-muted-foreground">
        Page content
      </div>
      <span
        className="absolute inset-0 bg-primary"
        style={{ animation: "wipe-slide 2400ms cubic-bezier(.32,.72,0,1) infinite" }}
      />
    </div>
  );
}

function FadeZoom() {
  return (
    <div className="relative h-20 w-44 overflow-hidden rounded-lg border border-border">
      <span
        className="absolute inset-0 grid place-items-center bg-primary/15 font-mono text-[10px] text-primary"
        style={{ animation: "fade-zoom 2600ms ease-in-out infinite" }}
      >
        Scene A
      </span>
    </div>
  );
}

function CurtainReveal() {
  return (
    <div className="relative h-20 w-44 overflow-hidden rounded-lg border border-border">
      <div className="grid h-full place-items-center font-mono text-[10px] text-muted-foreground">
        Revealed content
      </div>
      <span
        className="absolute inset-0 origin-top bg-foreground"
        style={{ animation: "curtain-reveal 2200ms cubic-bezier(.32,.72,0,1) infinite alternate" }}
      />
    </div>
  );
}

function BorderTrace() {
  return (
    <div className="relative grid h-14 w-36 place-items-center overflow-hidden rounded-lg border border-border bg-surface font-mono text-[10px]">
      Trace focus
      <span className="absolute left-0 top-0 h-0.5 w-10 bg-primary" style={{ animation: "border-trace 1800ms linear infinite" }} />
    </div>
  );
}

function IconOrbit() {
  return (
    <div className="relative grid size-20 place-items-center rounded-full border border-border bg-surface">
      <span className="font-display text-xl font-semibold">+</span>
      <span className="absolute left-1/2 top-1/2 size-3 rounded-sm bg-primary" style={{ animation: "icon-orbit 2200ms cubic-bezier(.32,.72,0,1) infinite" }} />
    </div>
  );
}

function ToggleMorph() {
  return (
    <div className="relative h-8 w-16 rounded-full border border-border bg-surface">
      <span className="absolute left-1 top-1 grid size-6 place-items-center rounded-full bg-primary text-[12px] text-primary-foreground" style={{ animation: "toggle-morph 1600ms cubic-bezier(.32,.72,0,1) infinite" }}>
        ✓
      </span>
    </div>
  );
}

function RadialMenu() {
  const points = [[0, -42], [40, -8], [25, 35], [-25, 35], [-40, -8]];
  return (
    <div className="relative grid size-28 place-items-center">
      {points.map(([x, y], i) => <span key={i} className="absolute size-5 rounded-full border border-primary/40 bg-surface" style={{ ["--rx" as string]: `${x}px`, ["--ry" as string]: `${y}px`, animation: `radial-menu 2000ms cubic-bezier(.32,.72,0,1) ${i * 60}ms infinite` }} />)}
      <span className="relative grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">+</span>
    </div>
  );
}

function MaskReveal() {
  return <div className="grid h-20 w-40 place-items-center rounded-lg bg-primary font-display text-base font-semibold text-primary-foreground" style={{ animation: "mask-reveal 1400ms cubic-bezier(.32,.72,0,1) infinite alternate" }}>Unveiled</div>;
}

function ElasticStack() {
  return (
    <div className="relative h-24 w-40">
      {[0, 1, 2].map((i) => <span key={i} className="absolute left-5 top-3 h-16 w-28 rounded-lg border border-border bg-surface shadow-sm" style={{ ["--stack-x" as string]: `${i * 12}px`, ["--stack-y" as string]: `${i * 7}px`, animation: `elastic-stack 1900ms cubic-bezier(.18,.89,.32,1.28) ${i * 120}ms infinite alternate` }} />)}
    </div>
  );
}

function HorizontalScrub() {
  return (
    <div className="w-48 overflow-hidden rounded-lg border border-border bg-surface p-2">
      <div className="flex w-max gap-2" style={{ animation: "horizontal-scrub 3000ms ease-in-out infinite alternate" }}>
        {["01", "02", "03", "04"].map((n) => <span key={n} className="grid h-14 w-20 place-items-center rounded-md bg-surface-muted font-mono text-[10px] text-primary">{n}</span>)}
      </div>
    </div>
  );
}

function StickyCounter() {
  return (
    <div className="flex items-center gap-3 overflow-hidden rounded-lg border border-border bg-surface px-4 py-3">
      <div className="h-7 overflow-hidden font-mono text-xl font-semibold text-primary"><span className="flex flex-col" style={{ animation: "sticky-counter 2400ms steps(4) infinite" }}>{[1,2,3,4,1].map((n,i) => <span key={i} className="h-7">0{n}</span>)}</span></div>
      <div className="space-y-1"><span className="block h-2 w-20 rounded-full bg-foreground/15"/><span className="block h-2 w-14 rounded-full bg-foreground/10"/></div>
    </div>
  );
}

function OrbitalLoader() {
  return (
    <div className="relative grid size-20 place-items-center"><span className="size-4 rounded-full bg-primary"/>{[0,1,2].map((i) => <span key={i} className="absolute inset-1 rounded-full border border-border" style={{ transform: `scale(${0.55 + i * 0.22})`, animation: `orbital-loader ${1200 + i * 350}ms linear infinite` }}><i className="absolute left-1/2 top-0 size-2 -translate-x-1/2 rounded-full bg-accent"/></span>)}</div>
  );
}

function LiquidMeter() {
  return <div className="relative h-20 w-14 overflow-hidden rounded-b-xl border border-border bg-surface"><span className="absolute inset-x-0 bottom-0 bg-primary/75" style={{ animation: "liquid-meter 2600ms ease-in-out infinite" }}><i className="absolute -top-2 left-0 h-4 w-24 rounded-[50%] bg-primary/40" style={{ animation: "liquid-wave 1300ms ease-in-out infinite alternate" }}/></span><span className="absolute inset-0 grid place-items-center font-mono text-[9px]">72%</span></div>;
}

function TextSplit() {
  return <div className="relative h-9 w-32 font-display text-2xl font-semibold"><span className="absolute inset-0 overflow-hidden [clip-path:inset(0_0_50%_0)]" style={{ animation: "text-split-top 1800ms cubic-bezier(.32,.72,0,1) infinite" }}>MOTION</span><span className="absolute inset-0 overflow-hidden [clip-path:inset(50%_0_0_0)]" style={{ animation: "text-split-bottom 1800ms cubic-bezier(.32,.72,0,1) infinite" }}>MOTION</span></div>;
}

function KineticUnderline() {
  return <div className="relative font-display text-xl font-semibold">Make it clear<svg className="absolute -bottom-2 left-0 h-2 w-full text-primary" viewBox="0 0 120 8" aria-hidden="true"><path d="M2 5c28-5 65 3 116-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" pathLength="1" style={{ animation: "kinetic-underline 2100ms cubic-bezier(.32,.72,0,1) infinite" }}/></svg></div>;
}

function GlyphWave() {
  return <p dir="rtl" aria-label="حروف متحركة" className="flex font-display text-2xl font-semibold">{"حروف متحركة".split("").map((glyph, index) => <span aria-hidden="true" key={`${glyph}-${index}`} className="inline-block" style={{ animation: `glyph-wave 1800ms ease-in-out ${index * 70}ms infinite` }}>{glyph === " " ? "\u00a0" : glyph}</span>)}</p>;
}

function HighlightSweep() {
  return <p className="relative isolate overflow-hidden px-1 font-display text-xl font-semibold"><span className="relative z-10">Ideas worth reading</span><span aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-3 origin-left bg-accent/70" style={{ animation: "highlight-sweep 2200ms cubic-bezier(.32,.72,0,1) infinite" }} /></p>;
}

function LineMirror() {
  return <div className="relative h-16 font-display text-xl font-semibold"><span className="block">REFLECTION</span><span aria-hidden="true" className="absolute left-0 top-7 block origin-top scale-y-[-1] text-foreground/20 [mask-image:linear-gradient(to_bottom,var(--color-foreground),transparent)]" style={{ animation: "line-mirror 2400ms ease-in-out infinite" }}>REFLECTION</span></div>;
}

function CharacterShutter() {
  return <p aria-label="REVEAL" className="flex font-display text-2xl font-semibold">{"REVEAL".split("").map((letter, index) => <span aria-hidden="true" key={letter + index} className="inline-block" style={{ animation: `character-shutter 1600ms cubic-bezier(.32,.72,0,1) ${index * 90}ms infinite` }}>{letter}</span>)}</p>;
}

function TextGlitch() {
  return <div className="relative font-mono text-xl font-semibold"><span>SYNC_READY</span><span aria-hidden="true" className="absolute inset-0 text-primary [clip-path:inset(8%_0_58%_0)]" style={{ animation: "text-glitch-a 1900ms steps(2) infinite" }}>SYNC_READY</span><span aria-hidden="true" className="absolute inset-0 text-accent [clip-path:inset(58%_0_12%_0)]" style={{ animation: "text-glitch-b 1900ms steps(2) infinite" }}>SYNC_READY</span></div>;
}

function WordWheel() {
  return <div className="flex items-center gap-2 font-display text-lg font-semibold"><span>Build for</span><span className="h-7 overflow-hidden text-primary"><span className="flex flex-col" style={{ animation: "word-wheel 3000ms cubic-bezier(.32,.72,0,1) infinite" }}>{["people", "clarity", "motion", "people"].map((word, index) => <span key={`${word}-${index}`} className="h-7">{word}</span>)}</span></span></div>;
}

function InkBleed() {
  return <p className="font-display text-3xl font-semibold" style={{ animation: "ink-bleed 2300ms ease-in-out infinite" }}>Editorial</p>;
}

function OutlineFill() {
  return <div dir="rtl" className="relative font-display text-3xl font-bold"><span className="text-transparent [-webkit-text-stroke:1px_var(--color-foreground)]">إبداع</span><span aria-hidden="true" className="absolute inset-0 overflow-hidden text-primary" style={{ animation: "outline-fill 2600ms cubic-bezier(.32,.72,0,1) infinite" }}>إبداع</span></div>;
}

function AuroraRibbons() {
  return <div className="relative h-20 w-44 overflow-hidden rounded-lg border border-border bg-surface">{[0,1,2].map((i) => <span key={i} className={cn("absolute -left-12 h-7 w-64 rounded-[50%] border-4", i === 1 ? "border-accent/40" : "border-primary/35")} style={{ top: `${14 + i * 18}px`, animation: `aurora-ribbon ${3600 + i * 600}ms ease-in-out ${i * 180}ms infinite alternate` }}/>)}</div>;
}

function ContourWave() {
  return <div className="relative grid h-20 w-44 place-items-center overflow-hidden rounded-lg border border-border bg-surface">{[0,1,2,3].map((i) => <span key={i} className="absolute rounded-[45%] border border-primary/45" style={{ width: `${32 + i * 28}px`, height: `${20 + i * 16}px`, animation: `contour-wave 3200ms ease-in-out ${i * 180}ms infinite` }}/>)}</div>;
}

function PanelStack() {
  return <div className="relative h-20 w-44 overflow-hidden rounded-lg border border-border bg-surface">{[0,1,2].map((i) => <span key={i} className={cn("absolute inset-0 grid place-items-center font-mono text-[10px]", i === 0 ? "bg-primary text-primary-foreground" : i === 1 ? "bg-accent text-accent-foreground" : "bg-surface-muted text-foreground")} style={{ animation: `panel-stack 2400ms cubic-bezier(.32,.72,0,1) ${i * 180}ms infinite` }}>{String(i + 1).padStart(2,"0")}</span>)}</div>;
}

function PixelDissolve() {
  return <div className="grid h-20 w-44 grid-cols-6 overflow-hidden rounded-lg border border-border">{Array.from({ length: 24 }, (_, i) => <span key={i} className={i % 3 === 0 ? "bg-primary" : i % 3 === 1 ? "bg-accent" : "bg-surface-muted"} style={{ animation: `pixel-dissolve 2600ms steps(2) ${(i % 6) * 70 + Math.floor(i / 6) * 110}ms infinite` }}/>)}</div>;
}

const loginField = "h-6 w-24 rounded-md border border-border bg-surface px-2 font-mono text-[8px] leading-6 text-muted-foreground shadow-sm";

function LoginAstronautPull() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface-muted">
      <span className="absolute left-5 top-4 size-1 rounded-full bg-primary/70" />
      <span className="absolute right-8 top-7 size-1 rounded-full bg-foreground/30" />
      <span className="absolute right-16 top-3 size-0.5 rounded-full bg-foreground/40" />
      <div className="absolute bottom-3 left-0 right-0 h-px bg-border-strong" />
      <div className="absolute bottom-3" style={{ animation: "login-field-drag 3600ms cubic-bezier(.32,.72,0,1) infinite" }}>
        <div className={loginField}>email</div>
      </div>
      <div className="absolute bottom-3" style={{ animation: "login-walk 3600ms cubic-bezier(.32,.72,0,1) infinite" }}>
        <div className="relative h-9 w-7 text-foreground" style={{ animation: "login-bob 600ms ease-in-out infinite" }}>
          <svg viewBox="0 0 28 36" aria-hidden="true" className="h-full w-full overflow-visible">
            <circle cx="14" cy="8" r="7" className="fill-surface stroke-current" strokeWidth="1.5" />
            <path d="M9 7.5c2-2.5 8-2.5 10 0v3H9z" className="fill-primary/35 stroke-primary" strokeWidth="1" />
            <rect x="8" y="15" width="12" height="12" rx="4" className="fill-primary stroke-primary" />
            <rect x="10.5" y="17" width="7" height="4" rx="1" className="fill-primary-foreground/80" />
            <path d="M8 18 3 23M20 18l5 5M11 27l-2 7M17 27l2 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="0.5" y="21" width="4" height="4" rx="1" className="fill-surface stroke-current" />
          </svg>
        </div>
        <div className="absolute -left-9 top-4 h-px w-10 origin-right rotate-6 bg-foreground/60" />
      </div>
    </div>
  );
}

function LoginMotoDelivery() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface-muted">
      <div className="absolute bottom-3 left-0 right-0 h-px bg-border-strong" />
      <div className="absolute bottom-3" style={{ animation: "login-moto-ride 3200ms cubic-bezier(.32,.72,0,1) infinite" }}>
        <div className={cn(loginField, "absolute -top-8 left-1 w-20")}>password</div>
        <svg viewBox="0 0 72 36" aria-hidden="true" className="h-9 w-[72px] overflow-visible text-foreground">
          <g style={{ transformOrigin: "17px 28px", animation: "login-wheel-spin 500ms linear infinite" }}>
            <circle cx="17" cy="28" r="7" className="fill-surface stroke-current" strokeWidth="2.5" />
            <path d="M17 22v12M11 28h12" stroke="currentColor" strokeWidth="1" />
          </g>
          <g style={{ transformOrigin: "56px 28px", animation: "login-wheel-spin 500ms linear infinite" }}>
            <circle cx="56" cy="28" r="7" className="fill-surface stroke-current" strokeWidth="2.5" />
            <path d="M56 22v12M50 28h12" stroke="currentColor" strokeWidth="1" />
          </g>
          <path d="M17 27h15l8-12h11l5 12M32 27l-8-13h13" fill="none" className="stroke-primary" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M43 14h11M52 12l5 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="34" cy="8" r="4" className="fill-primary stroke-current" strokeWidth="1" />
          <path d="M33 12l7 8-9 1-7-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function LoginCarArrival() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface-muted">
      <div className="absolute bottom-3 left-0 right-0 h-px bg-border-strong" />
      <div className="absolute bottom-3" style={{ animation: "login-car-drive 3400ms cubic-bezier(.32,.72,0,1) infinite" }}>
        <div className="absolute -top-11 left-3 rounded-md border border-border bg-surface p-1 shadow-sm">
          <div className="mb-1 h-1.5 w-10 rounded-full bg-foreground/15" />
          <div className="h-1.5 w-10 rounded-full bg-primary/40" />
        </div>
        <svg viewBox="0 0 76 31" aria-hidden="true" className="h-[31px] w-[76px] overflow-visible text-foreground">
          <path d="M5 21l4-9c1-2 3-3 5-3h13l9-7h17c3 0 5 2 7 4l7 8 5 2v8H5z" className="fill-primary stroke-primary" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M33 9l6-5h12c2 0 4 1 5 3l2 2z" className="fill-surface-muted stroke-current" strokeWidth="1" />
          <path d="M29 9h3M8 17h8M66 17h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {[19, 58].map((x) => (
            <g key={x} style={{ transformOrigin: `${x}px 24px`, animation: "login-wheel-spin 600ms linear infinite" }}>
              <circle cx={x} cy="24" r="6" className="fill-foreground stroke-surface" strokeWidth="2" />
              <path d={`M${x} 20v8M${x - 4} 24h8`} className="stroke-surface" strokeWidth="1" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

function LoginPlaneBanner() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface-muted">
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-md border border-border bg-surface p-1.5">
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="h-1.5 w-14 rounded-full bg-foreground/15" />
      </div>
      <div className="absolute top-3" style={{ animation: "login-plane-fly 4200ms ease-in-out infinite" }}>
        <svg viewBox="0 0 43 21" aria-hidden="true" className="h-5 w-10 text-foreground">
          <path d="M2 12 17 9 25 1l4 1-4 8 13 2c3 1 3 3 0 4l-13 1 4 3-4 1-8-4-15-1z" className="fill-primary stroke-current" strokeWidth="1" strokeLinejoin="round" />
          <circle cx="20" cy="13" r="1" className="fill-primary-foreground" />
        </svg>
        <span className="absolute left-8 top-3 h-px w-4 bg-foreground/50" />
        <div className="absolute left-12 top-1 h-4 w-16 border border-primary/40 bg-surface px-1 font-mono text-[6px] leading-4 text-primary shadow-sm" style={{ animation: "login-banner-wave 900ms ease-in-out infinite" }}>
          Welcome back
        </div>
      </div>
    </div>
  );
}

function LoginRobotPeek() {
  return (
    <div className="relative grid h-24 w-52 place-items-center overflow-hidden rounded-lg border border-border bg-surface-muted">
      <div className={cn(loginField, "relative z-10 w-28")}>••••••••</div>
      <div className="absolute bottom-2 z-0" style={{ animation: "login-robot-peek 3000ms cubic-bezier(.32,.72,0,1) infinite" }}>
        <svg viewBox="0 0 48 42" aria-hidden="true" className="h-11 w-12 overflow-visible text-foreground">
          <path d="M24 7V2M20 2h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <rect x="7" y="7" width="34" height="25" rx="7" className="fill-surface stroke-current" strokeWidth="2" />
          <path d="M7 17H3v10h4M41 17h4v10h-4" className="fill-primary stroke-current" strokeWidth="2" />
          <circle cx="17" cy="18" r="3" className="fill-primary" />
          <circle cx="31" cy="18" r="3" className="fill-primary" />
          <path d="M17 26c4 3 10 3 14 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M14 32v7M34 32v7M9 39h10M29 39h10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

function LoginDoorOpen() {
  return (
    <div className="relative grid h-24 w-52 place-items-center overflow-hidden rounded-lg border border-border bg-surface-muted" style={{ perspective: "400px" }}>
      <div className="rounded-md border border-border bg-surface p-1.5 shadow-sm">
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="h-2 w-14 rounded-full bg-primary/50" />
      </div>
      <div
        className="absolute inset-y-2 left-1/2 w-16 origin-left border-2 border-foreground/30 bg-foreground/90 shadow-lg"
        style={{ animation: "login-door-open 2800ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        <span className="absolute inset-2 border border-background/20" />
        <span className="absolute inset-x-3 top-3 h-5 border border-background/20" />
        <span className="absolute inset-x-3 bottom-3 h-7 border border-background/20" />
        <span className="absolute right-1.5 top-1/2 size-1.5 rounded-full bg-primary" />
      </div>
    </div>
  );
}

function LoginSpotlightStage() {
  return (
    <div className="relative grid h-24 w-52 place-items-center overflow-hidden rounded-lg border border-border bg-foreground/90">
      <span className="absolute left-2 top-1 z-10 size-2 rounded-full border border-background/50 bg-primary" />
      <span className="absolute right-2 top-1 z-10 size-2 rounded-full border border-background/50 bg-primary" />
      {[-1, 1].map((side) => (
        <span
          key={side}
          className="absolute -top-4 h-24 w-10 bg-primary/25 blur-[2px]"
          style={{
            left: side < 0 ? "12%" : "auto",
            right: side > 0 ? "12%" : "auto",
            clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)",
            transformOrigin: "top center",
            animation: `login-spotlight-sweep 3600ms ease-in-out infinite ${side < 0 ? "reverse" : ""}`,
          }}
        />
      ))}
      <div className="relative rounded-md border border-border bg-surface p-1.5 shadow-lg">
        <div className="mx-auto mb-1.5 size-2 rounded-full bg-primary" />
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="h-2 w-14 rounded-full bg-primary/50" />
      </div>
    </div>
  );
}

function LoginPaperPlane() {
  return (
    <div className="relative grid h-24 w-52 place-items-center overflow-hidden rounded-lg border border-border bg-surface-muted">
      <div className="rounded-md border border-border bg-surface p-1.5 shadow-sm" style={{ animation: "login-form-drop 3800ms ease-in-out infinite" }}>
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="h-2 w-14 rounded-full bg-primary/50" />
      </div>
      <div className="absolute left-0 top-1/3" style={{ animation: "login-plane-loop 3800ms ease-in-out infinite" }}>
        <svg viewBox="0 0 38 28" aria-hidden="true" className="h-7 w-10 text-foreground drop-shadow-sm">
          <path d="M2 13 35 2 23 25l-7-8z" className="fill-surface stroke-current" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="m16 17 19-15-13 11 1 12" fill="none" className="stroke-primary" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setPos({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
      }}
      className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface-muted"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-[background] duration-150"
        style={{ background: `radial-gradient(90px circle at ${pos.x}% ${pos.y}%, color-mix(in oklab, var(--color-primary) 28%, transparent), transparent 70%)` }}
      />
      <div className="grid h-full place-items-center font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Move pointer</div>
    </div>
  );
}

function ShockwaveRing() {
  return (
    <div className="relative grid h-24 w-24 place-items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute inset-0 rounded-full border-2 border-primary"
          style={{ animation: `shockwave-ring 1800ms cubic-bezier(.16,1,.3,1) infinite ${i * 600}ms` }}
        />
      ))}
      <span className="grid h-10 w-10 place-items-center rounded-full bg-primary font-mono text-[9px] font-bold text-primary-foreground">OK</span>
    </div>
  );
}

function CubeFlip() {
  return (
    <div className="grid h-24 w-40 place-items-center" style={{ perspective: "500px" }}>
      <div className="relative h-16 w-32" style={{ transformStyle: "preserve-3d", animation: "cube-flip 2600ms cubic-bezier(.32,.72,0,1) infinite" }}>
        <div className="absolute inset-0 grid place-items-center rounded-md border border-primary/50 bg-primary font-display text-sm font-bold text-primary-foreground" style={{ transform: "translateZ(32px)" }}>Front</div>
        <div className="absolute inset-0 grid place-items-center rounded-md border border-border bg-surface font-display text-sm font-bold text-foreground" style={{ transform: "rotateX(90deg) translateZ(32px)" }}>Top</div>
      </div>
    </div>
  );
}

function ScrollProgressLine() {
  return (
    <div className="flex h-24 w-52 flex-col gap-2 rounded-lg border border-border bg-surface p-3">
      <div className="h-1 w-full overflow-hidden rounded-full bg-surface-muted">
        <div className="h-full bg-primary" style={{ animation: "scroll-progress 3200ms linear infinite" }} />
      </div>
      {[80, 95, 60, 88, 70].map((w, i) => (
        <div key={i} className="h-1.5 rounded-full bg-foreground/10" style={{ width: `${w}%` }} />
      ))}
    </div>
  );
}

function MorphDots() {
  return (
    <div className="flex h-24 items-center gap-2">
      {[0, 1, 2].map((i) => (
        <span key={i} className="h-3 w-3 rounded-full bg-primary" style={{ animation: `morph-dots 1600ms cubic-bezier(.65,0,.35,1) infinite ${i * 200}ms` }} />
      ))}
    </div>
  );
}

function MarqueeStrip() {
  const phrase = "حركة سلسة · تصميم عربي · ";
  return (
    <div dir="rtl" className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface">
      <div className="absolute top-1/2 flex -translate-y-1/2 whitespace-nowrap font-display text-lg font-semibold text-foreground" style={{ animation: "marquee-strip 9000ms linear infinite" }}>
        <span className="px-2">{phrase.repeat(3)}</span>
        <span className="px-2" aria-hidden="true">{phrase.repeat(3)}</span>
      </div>
    </div>
  );
}

function GridPulse() {
  return (
    <div className="grid h-24 w-52 grid-cols-8 gap-1 rounded-lg border border-border bg-surface p-2">
      {Array.from({ length: 32 }, (_, i) => (
        <span key={i} className="rounded-sm bg-primary/20" style={{ animation: `grid-pulse 4200ms ease-in-out infinite ${(i % 8) * 120 + Math.floor(i / 8) * 180}ms` }} />
      ))}
    </div>
  );
}

function IrisWipe() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface-muted">
      <div className="absolute inset-0 grid place-items-center font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Page one</div>
      <div className="absolute inset-0 grid place-items-center bg-primary font-display text-sm font-bold text-primary-foreground" style={{ animation: "iris-wipe 2400ms cubic-bezier(.7,0,.3,1) infinite" }}>
        Page two
      </div>
    </div>
  );
}

function BreathingDots() {
  return (
    <div className="flex items-center gap-2">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-3 rounded-full bg-primary"
          style={{ animation: `breathing-dots 1.8s ease-in-out ${i * 0.3}s infinite` }}
        />
      ))}
    </div>
  );
}

function CascadeTiles() {
  return (
    <div className="grid grid-cols-3 gap-1.5" style={{ perspective: 300 }}>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={cn("h-7 w-9 rounded-sm", i % 2 ? "bg-primary/70" : "bg-foreground/70")}
          style={{
            animation: `cascade-tiles 2.4s cubic-bezier(.32,.72,0,1) ${i * 0.12}s infinite`,
            transformOrigin: "top",
          }}
        />
      ))}
    </div>
  );
}

function NeonFlicker() {
  return (
    <span
      className="rounded border border-primary/60 px-4 py-2 font-mono text-sm tracking-[.3em] text-primary"
      style={{ animation: "neon-flicker 2.6s linear infinite", textShadow: "0 0 8px var(--color-primary)" }}
    >
      OPEN
    </span>
  );
}

function PendulumSwing() {
  return (
    <div className="flex h-16 flex-col items-center">
      <span className="size-1.5 rounded-full bg-foreground" />
      <div
        className="flex flex-col items-center"
        style={{ animation: "pendulum-swing 1.6s ease-in-out infinite", transformOrigin: "top center" }}
      >
        <span className="h-8 w-px bg-foreground/40" />
        <span className="size-3.5 rounded-full bg-primary" />
      </div>
    </div>
  );
}

function RadarSweep() {
  return (
    <div className="relative size-20 overflow-hidden rounded-full border border-primary/40">
      <span className="absolute inset-0 rounded-full border border-primary/20" style={{ transform: "scale(.66)" }} />
      <span className="absolute inset-0 rounded-full border border-primary/20" style={{ transform: "scale(.33)" }} />
      <span
        className="absolute left-1/2 top-1/2 h-1/2 w-px origin-top bg-primary"
        style={{ animation: "radar-sweep 2.4s linear infinite" }}
      />
      <span
        className="absolute left-[30%] top-[28%] size-1.5 rounded-full bg-primary"
        style={{ animation: "radar-blip 2.4s ease-out .4s infinite" }}
      />
      <span
        className="absolute left-[64%] top-[58%] size-1.5 rounded-full bg-primary"
        style={{ animation: "radar-blip 2.4s ease-out 1.2s infinite" }}
      />
    </div>
  );
}

function StretchLetters() {
  return (
    <span className="font-display text-lg font-bold" style={{ animation: "stretch-letters 2.2s ease-in-out infinite" }}>
      FABRIK
    </span>
  );
}

function DepthBlur() {
  return (
    <div className="flex items-center gap-3">
      {["Near", "Mid", "Far"].map((label, i) => (
        <span
          key={label}
          className="rounded border border-border bg-surface px-3 py-2 font-mono text-[9px]"
          style={{ animation: `depth-blur 3s ease-in-out ${i}s infinite` }}
        >
          {label}
        </span>
      ))}
    </div>
  );
}

function SnapBack() {
  return (
    <span
      className="grid size-12 place-items-center rounded-lg bg-primary font-mono text-[9px] text-primary-foreground"
      style={{ animation: "snap-back 1.4s cubic-bezier(.32,.72,0,1) infinite" }}
    >
      TAP
    </span>
  );
}

function TiltGlare() {
  return (
    <div className="relative size-14 overflow-hidden rounded-lg border border-border bg-surface" style={{ animation: "tilt-glare 1.8s ease-in-out infinite" }}>
      <span className="absolute inset-y-0 w-4 bg-foreground/15 blur-sm" style={{ animation: "glare-sweep 1.8s ease-in-out infinite" }} />
    </div>
  );
}

function MagneticSnap() {
  return (
    <span
      className="grid size-12 place-items-center rounded-full bg-primary font-mono text-[9px] text-primary-foreground"
      style={{ animation: "magnetic-snap 1.4s cubic-bezier(.34,1.56,.64,1) infinite" }}
    >
      PULL
    </span>
  );
}

function UnfoldLetter() {
  return (
    <div className="w-20 space-y-0.5" style={{ perspective: "200px" }}>
      <div className="h-5 origin-bottom rounded-t border border-border bg-surface" style={{ animation: "unfold-letter 2.2s ease-in-out infinite" }} />
      <div className="h-8 rounded-b border border-border bg-background p-1">
        <div className="h-1 w-3/4 rounded-full bg-foreground/20" />
        <div className="mt-1 h-1 w-1/2 rounded-full bg-foreground/15" />
      </div>
    </div>
  );
}

function StackFan() {
  return (
    <div className="relative h-16 w-20">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute inset-x-4 top-2 h-12 rounded border border-border bg-surface shadow-sm"
          style={{ animation: `stack-fan 2.4s ease-in-out ${i * 0.15}s infinite`, transformOrigin: "bottom center", ["--fan" as string]: i - 1 }}
        />
      ))}
    </div>
  );
}

function RingFill() {
  return (
    <div className="relative grid size-14 place-items-center">
      <svg viewBox="0 0 36 36" className="size-14 -rotate-90">
        <circle cx="18" cy="18" r="15" fill="none" className="stroke-foreground/10" strokeWidth="3" />
        <circle cx="18" cy="18" r="15" fill="none" className="stroke-primary" strokeWidth="3" strokeDasharray="94" style={{ animation: "ring-fill 2.4s linear infinite" }} />
      </svg>
      <span className="absolute font-mono text-[8px] text-muted-foreground">%</span>
    </div>
  );
}

function BlurFocusWords() {
  const words = ["كلمة", "تلو", "كلمة"];
  return (
    <div dir="rtl" className="flex gap-1.5 font-display text-[13px] font-semibold">
      {words.map((w, i) => (
        <span key={w} style={{ animation: `blur-focus-words 2s ease-in-out ${i * 0.4}s infinite` }}>{w}</span>
      ))}
    </div>
  );
}

function DriftingEmbers() {
  return (
    <div className="relative h-16 w-24 overflow-hidden rounded-lg bg-foreground">
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="absolute bottom-0 size-1 rounded-full bg-primary"
          style={{ left: `${12 + i * 18}%`, animation: `drifting-embers 3s linear ${i * 0.6}s infinite` }}
        />
      ))}
    </div>
  );
}

function SlideOverlap() {
  return (
    <div className="relative h-14 w-20 overflow-hidden rounded-lg border border-border bg-surface">
      <div className="absolute inset-0 grid place-items-center font-mono text-[8px] text-muted-foreground">PAGE A</div>
      <div className="absolute inset-0 grid place-items-center bg-primary font-mono text-[8px] text-primary-foreground" style={{ animation: "slide-overlap 1.6s cubic-bezier(.7,0,.3,1) infinite" }}>PAGE B</div>
    </div>
  );
}

function SvgPathDraw() {
  return (
    <svg width="180" height="88" viewBox="0 0 180 88" aria-hidden="true">
      <path
        d="M18 64 C42 18, 76 22, 94 54 S142 76, 162 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength="100"
        className="text-primary"
        style={{ animation: "motion-svg-draw 2200ms cubic-bezier(.32,.72,0,1) infinite" }}
      />
      <circle
        cx="162"
        cy="28"
        r="6"
        className="fill-primary"
        style={{ animation: "motion-svg-dot 2200ms ease-in-out infinite" }}
      />
    </svg>
  );
}

function useMotionPreference() {
  const [reduce, setReduce] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduce;
}

function SpringField() {
  const [point, setPoint] = useState({ x: 90, y: 45 });
  const reduce = useMotionPreference();

  return (
    <div
      aria-hidden="true"
      data-motion-preview="spring-field"
      onPointerMove={(event) => {
        if (reduce) return;
        const rect = event.currentTarget.getBoundingClientRect();
        setPoint({ x: event.clientX - rect.left, y: event.clientY - rect.top });
      }}
      onPointerLeave={() => setPoint({ x: 90, y: 45 })}
      className="relative h-24 w-48 rounded-xl border border-border bg-surface-muted"
    >
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const baseX = 28 + (i % 3) * 58;
        const baseY = 28 + Math.floor(i / 3) * 34;
        const dx = (point.x - baseX) * 0.08;
        const dy = (point.y - baseY) * 0.08;
        return (
          <span
            key={i}
            className="absolute size-4 rounded-full bg-primary/80 motion-safe:transition-transform motion-safe:duration-300"
            style={{
              left: baseX,
              top: baseY,
              transform: reduce ? "none" : `translate(${dx}px, ${dy}px)`,
              transitionTimingFunction: "cubic-bezier(.2,.9,.3,1.2)",
            }}
          />
        );
      })}
    </div>
  );
}

function ScrollCameraZoom() {
  const [progress, setProgress] = useState(0);
  const reduce = useMotionPreference();

  return (
    <div
      aria-label="Scroll preview: camera zoom"
      role="region"
      tabIndex={0}
      data-motion-preview="scroll-camera-zoom"
      onScroll={(event) => {
        const pane = event.currentTarget;
        const range = pane.scrollHeight - pane.clientHeight;
        if (range > 0) setProgress(Math.max(0, Math.min(1, pane.scrollTop / range)));
      }}
      className="relative h-24 w-48 overflow-y-auto overscroll-contain rounded-xl border border-border bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div aria-hidden="true" className="relative h-56">
        <div className="sticky top-0 h-24 overflow-hidden">
          <div
            data-motion-layer="camera-scene"
            className="absolute inset-0"
            style={
              reduce
                ? undefined
                : { transform: `scale(${1 + progress * 0.32}) translateY(${progress * -6}px)` }
            }
          >
            <span className="absolute left-4 top-4 size-10 rounded-lg bg-primary/20" />
            <span className="absolute right-5 top-7 h-10 w-16 rounded-lg bg-primary/45" />
            <span className="absolute bottom-3 left-12 h-7 w-24 rounded-lg bg-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SceneFold3D() {
  return (
    <div className="relative h-24 w-48 overflow-hidden rounded-xl border border-border bg-foreground [perspective:500px]">
      <div
        className="absolute inset-2 origin-left rounded-lg bg-surface"
        style={{ animation: "motion-scene-fold-a 2600ms cubic-bezier(.32,.72,0,1) infinite" }}
      />
      <div
        className="absolute inset-2 origin-right rounded-lg bg-primary"
        style={{ animation: "motion-scene-fold-b 2600ms cubic-bezier(.32,.72,0,1) infinite" }}
      />
    </div>
  );
}

function HelixLoader() {
  return (
    <div className="relative h-20 w-24">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="absolute left-1/2 size-2 rounded-full bg-primary"
          style={{
            top: `${8 + i * 10}px`,
            animation: `motion-helix 1800ms linear ${i * -140}ms infinite`,
          }}
        />
      ))}
    </div>
  );
}

function VariableStretch() {
  return (
    <div
      className="font-display text-2xl font-semibold tracking-tight"
      style={{ animation: "motion-variable-stretch 2400ms ease-in-out infinite" }}
    >
      FABRIK
    </div>
  );
}

function PathFollowBadge() {
  return (
    <div
      aria-label="Hover or focus preview: path follow badge"
      role="region"
      tabIndex={0}
      data-motion-preview="path-follow-badge"
      className="relative h-24 w-48 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 192 96" aria-hidden="true">
        <path
          d="M24 70 C48 20, 132 18, 166 62"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          className="text-border"
        />
      </svg>
      <span
        aria-hidden="true"
        data-motion-layer="follow-badge"
        className="absolute left-0 top-0 grid size-8 place-items-center rounded-full bg-primary font-mono text-[8px] text-primary-foreground"
        style={{ offsetPath: "path('M24 70 C48 20, 132 18, 166 62')" }}
      >
        NEW
      </span>
    </div>
  );
}

function ChromaticFocus() {
  return (
    <div className="relative grid h-16 w-48 place-items-center overflow-hidden">
      <span className="font-display text-xl font-bold tracking-tight">FOCUS</span>
      <span
        aria-hidden="true"
        className="motion-reduce:hidden absolute font-display text-xl font-bold tracking-tight text-primary"
        style={{ animation: "motion-chroma-a 1900ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        FOCUS
      </span>
      <span
        aria-hidden="true"
        className="motion-reduce:hidden absolute font-display text-xl font-bold tracking-tight text-accent"
        style={{ animation: "motion-chroma-b 1900ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        FOCUS
      </span>
    </div>
  );
}
