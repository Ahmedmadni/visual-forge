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
      {kind === "login-astronaut-pull" && <LoginAstronautPull />}
      {kind === "login-moto-delivery" && <LoginMotoDelivery />}
      {kind === "login-car-arrival" && <LoginCarArrival />}
      {kind === "login-plane-banner" && <LoginPlaneBanner />}
      {kind === "login-robot-peek" && <LoginRobotPeek />}
      {kind === "login-door-open" && <LoginDoorOpen />}
      {kind === "login-spotlight-stage" && <LoginSpotlightStage />}
      {kind === "login-paper-plane" && <LoginPaperPlane />}
      {kind === "cursor-spotlight" && <CursorSpotlight />}
      {kind === "liquid-sheen" && <LiquidSheen />}
      {kind === "elastic-toggle" && <ElasticToggle />}
      {kind === "success-ring" && <SuccessRing />}
      {kind === "mask-reveal" && <MaskReveal />}
      {kind === "split-reveal" && <SplitReveal />}
      {kind === "scroll-depth" && <ScrollDepth />}
      {kind === "neon-trace" && <NeonTrace />}
      {kind === "glass-refraction" && <GlassRefraction />}
      {kind === "particle-orbit" && <ParticleOrbit />}
      {kind === "aurora-orbit" && <AuroraOrbit />}
      {kind === "noise-pulse" && <NoisePulse />}
      {kind === "card-3d-orbit" && <Card3DOrbit />}
      {kind === "blob-morph" && <BlobMorph />}
      {kind === "text-scan-reveal" && <TextScanReveal />}
      {kind === "glitch-slice" && <GlitchSlice />}
      {kind === "page-depth-push" && <PageDepthPush />}
      {kind === "portal-loader" && <PortalLoader />}
      {kind === "cursor-trail" && <CursorTrail />}
      {kind === "kinetic-lines" && <KineticLines />}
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
          style={{
            animation: `slide-in-side 1600ms cubic-bezier(.32,.72,0,1) ${i * 180}ms infinite alternate`,
          }}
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
        style={{
          ["--py" as string]: "-6px",
          animation: "parallax-layers 3000ms ease-in-out infinite",
        }}
      />
      <span
        className="absolute inset-x-12 top-12 h-8 rounded-full bg-primary/35"
        style={{
          ["--py" as string]: "-14px",
          animation: "parallax-layers 3000ms ease-in-out infinite",
        }}
      />
      <span
        className="absolute inset-x-20 top-16 h-6 rounded-full bg-primary"
        style={{
          ["--py" as string]: "-24px",
          animation: "parallax-layers 3000ms ease-in-out infinite",
        }}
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
          style={{
            animation: `scale-in 2000ms cubic-bezier(.32,.72,0,1) ${i * 110}ms infinite alternate`,
          }}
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
          style={{
            animation: `letter-cascade 1800ms cubic-bezier(.32,.72,0,1) ${i * 70}ms infinite alternate`,
          }}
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
        backgroundImage: "linear-gradient(120deg, var(--primary), var(--accent), var(--primary))",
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

const loginField =
  "h-6 w-24 rounded-md border border-border bg-surface px-2 font-mono text-[8px] leading-6 text-muted-foreground";

function LoginAstronautPull() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface">
      <div className="absolute bottom-3 left-0 right-0 h-px bg-border" />
      <div
        className="absolute bottom-3"
        style={{ animation: "login-field-drag 3600ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        <div className={loginField}>email</div>
      </div>
      <div
        className="absolute bottom-3"
        style={{ animation: "login-walk 3600ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        <div style={{ animation: "login-bob 600ms ease-in-out infinite" }}>
          <div className="ml-auto h-3 w-3 rounded-full border border-border bg-surface" />
          <div className="h-4 w-4 rounded-md bg-primary" />
        </div>
        <div className="absolute -left-8 top-2 h-px w-8 origin-right rotate-6 bg-foreground/40" />
      </div>
    </div>
  );
}

function LoginMotoDelivery() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface">
      <div className="absolute bottom-3 left-0 right-0 h-px bg-border" />
      <div
        className="absolute bottom-3"
        style={{ animation: "login-moto-ride 3200ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        <div className={cn(loginField, "absolute -top-7 left-4")}>password</div>
        <div className="h-2 w-10 rounded-full bg-foreground/70" />
        <div className="mt-0.5 flex justify-between px-0.5">
          {[0, 1].map((i) => (
            <span
              key={i}
              className="block h-3.5 w-3.5 rounded-full border-2 border-foreground/70 bg-surface"
              style={{ animation: "login-wheel-spin 500ms linear infinite" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function LoginCarArrival() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface">
      <div className="absolute bottom-3 left-0 right-0 h-px bg-border" />
      <div
        className="absolute bottom-3"
        style={{ animation: "login-car-drive 3400ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        <div className="absolute -top-9 left-1 rounded-md border border-border bg-surface p-1 shadow-sm">
          <div className="mb-1 h-1.5 w-10 rounded-full bg-foreground/15" />
          <div className="h-1.5 w-10 rounded-full bg-primary/40" />
        </div>
        <div className="h-3 w-12 rounded-t-md bg-primary" />
        <div className="h-2.5 w-16 rounded-md bg-primary/80" />
        <div className="mt-0.5 flex justify-between px-1">
          {[0, 1].map((i) => (
            <span
              key={i}
              className="block h-3 w-3 rounded-full bg-foreground/70"
              style={{ animation: "login-wheel-spin 600ms linear infinite" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function LoginPlaneBanner() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-lg border border-border bg-surface">
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-md border border-border bg-surface p-1.5">
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="h-1.5 w-14 rounded-full bg-foreground/15" />
      </div>
      <div
        className="absolute top-3"
        style={{ animation: "login-plane-fly 4200ms ease-in-out infinite" }}
      >
        <div className="h-2 w-6 rounded-full bg-foreground/70" />
        <div
          className="absolute -right-16 top-0 h-4 w-14 border border-primary/40 bg-primary/15 font-mono text-[6px] leading-4 text-primary"
          style={{ animation: "login-banner-wave 900ms ease-in-out infinite" }}
        >
          Welcome back
        </div>
      </div>
    </div>
  );
}

function LoginRobotPeek() {
  return (
    <div className="relative grid h-24 w-52 place-items-center overflow-hidden rounded-lg border border-border bg-surface">
      <div className={cn(loginField, "relative z-10 w-28")}>••••••••</div>
      <div
        className="absolute bottom-2 z-0"
        style={{ animation: "login-robot-peek 3000ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        <div className="mx-auto h-4 w-6 rounded-t-md border border-border bg-foreground/10">
          <div className="mt-1 flex justify-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-primary" />
            <span className="h-1 w-1 rounded-full bg-primary" />
          </div>
        </div>
        <div className="mx-auto h-1 w-8 rounded-full bg-foreground/20" />
      </div>
    </div>
  );
}

function LoginDoorOpen() {
  return (
    <div
      className="relative grid h-24 w-52 place-items-center overflow-hidden rounded-lg border border-border bg-surface"
      style={{ perspective: "400px" }}
    >
      <div className="rounded-md border border-border bg-surface p-1.5 shadow-sm">
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="h-2 w-14 rounded-full bg-primary/50" />
      </div>
      <div
        className="absolute inset-y-2 left-1/2 w-16 origin-left rounded-sm border border-foreground/20 bg-foreground/80"
        style={{ animation: "login-door-open 2800ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        <span className="absolute right-1 top-1/2 h-1.5 w-1.5 rounded-full bg-primary" />
      </div>
    </div>
  );
}

function LoginSpotlightStage() {
  return (
    <div className="relative grid h-24 w-52 place-items-center overflow-hidden rounded-lg border border-border bg-foreground/90">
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
      <div className="rounded-md border border-border bg-surface p-1.5 shadow-lg">
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="h-2 w-14 rounded-full bg-primary/50" />
      </div>
    </div>
  );
}

function LoginPaperPlane() {
  return (
    <div className="relative grid h-24 w-52 place-items-center overflow-hidden rounded-lg border border-border bg-surface">
      <div
        className="rounded-md border border-border bg-surface p-1.5 shadow-sm"
        style={{ animation: "login-form-drop 3800ms ease-in-out infinite" }}
      >
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="mb-1 h-1.5 w-14 rounded-full bg-foreground/15" />
        <div className="h-2 w-14 rounded-full bg-primary/50" />
      </div>
      <div
        className="absolute left-0 top-1/3"
        style={{ animation: "login-plane-loop 3800ms ease-in-out infinite" }}
      >
        <div className="h-0 w-0 border-y-4 border-l-8 border-y-transparent border-l-foreground/70" />
      </div>
    </div>
  );
}

function CursorSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  const [point, setPoint] = useState({ x: 104, y: 48 });

  return (
    <div
      ref={ref}
      onPointerMove={(event) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        setPoint({ x: event.clientX - rect.left, y: event.clientY - rect.top });
      }}
      onPointerLeave={() => setPoint({ x: 104, y: 48 })}
      className="relative h-24 w-52 overflow-hidden rounded-xl border border-border bg-foreground text-background"
    >
      <div
        className="pointer-events-none absolute inset-0 transition-[background] duration-150"
        style={{
          background: `radial-gradient(72px circle at ${point.x}px ${point.y}px, color-mix(in oklch, var(--primary) 52%, transparent), transparent 72%)`,
        }}
      />
      <div className="relative z-10 flex h-full items-end justify-between p-3">
        <div>
          <div className="font-display text-sm font-semibold">Spotlight</div>
          <div className="font-mono text-[8px] opacity-60">MOVE POINTER</div>
        </div>
        <span className="size-2 rounded-full bg-primary" />
      </div>
    </div>
  );
}

function LiquidSheen() {
  return (
    <button
      type="button"
      className="focus-ring relative overflow-hidden rounded-full bg-primary px-6 py-3 text-[13px] font-semibold text-primary-foreground shadow-sm"
      style={{ animation: "effect-liquid-lift 1800ms cubic-bezier(.32,.72,0,1) infinite" }}
    >
      <span className="relative z-10">Launch project</span>
      <span
        className="pointer-events-none absolute -inset-y-4 -left-10 w-8 rotate-12 bg-white/50 blur-sm"
        style={{ animation: "effect-sheen-pass 1800ms cubic-bezier(.32,.72,0,1) infinite" }}
      />
    </button>
  );
}

function ElasticToggle() {
  const [enabled, setEnabled] = useState(true);
  return (
    <button
      type="button"
      aria-pressed={enabled}
      onClick={() => setEnabled((value) => !value)}
      className={cn(
        "focus-ring relative h-9 w-16 rounded-full border transition-colors duration-300",
        enabled ? "border-primary bg-primary/20" : "border-border bg-surface-muted",
      )}
    >
      <span
        className={cn(
          "absolute top-1 size-7 rounded-full bg-primary shadow-sm transition-[left,transform] duration-500",
          enabled ? "left-8" : "left-1",
        )}
        style={{ animation: "effect-elastic-thumb 1200ms cubic-bezier(.2,.9,.3,1.35) infinite" }}
      />
    </button>
  );
}

function SuccessRing() {
  return (
    <div className="relative grid size-16 place-items-center">
      <span
        className="absolute inset-1 rounded-full border-2 border-primary"
        style={{ animation: "effect-success-ring 1500ms ease-out infinite" }}
      />
      <span
        className="grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
        style={{ animation: "effect-success-pop 1500ms cubic-bezier(.2,.9,.3,1.2) infinite" }}
      >
        ✓
      </span>
    </div>
  );
}

function MaskReveal() {
  return (
    <div className="relative h-24 w-44 overflow-hidden rounded-xl border border-border bg-surface-muted">
      <div
        className="grid h-full place-items-center bg-primary font-display text-sm font-semibold text-primary-foreground"
        style={{
          animation: "effect-mask-reveal 1800ms cubic-bezier(.32,.72,0,1) infinite alternate",
        }}
      >
        Reveal
      </div>
    </div>
  );
}

function SplitReveal() {
  return (
    <div className="relative grid h-24 w-44 place-items-center overflow-hidden rounded-xl border border-border bg-primary/10">
      <span className="font-display text-sm font-semibold text-primary">FABRIK Motion</span>
      <span
        className="absolute inset-y-0 left-0 w-1/2 bg-foreground"
        style={{ animation: "effect-split-left 2200ms cubic-bezier(.32,.72,0,1) infinite" }}
      />
      <span
        className="absolute inset-y-0 right-0 w-1/2 bg-foreground"
        style={{ animation: "effect-split-right 2200ms cubic-bezier(.32,.72,0,1) infinite" }}
      />
    </div>
  );
}

function ScrollDepth() {
  const layers = [
    { top: 8, left: 14, opacity: 0.2, delay: 0 },
    { top: 24, left: 34, opacity: 0.45, delay: 160 },
    { top: 42, left: 54, opacity: 0.8, delay: 320 },
  ];
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-xl border border-border bg-surface-muted">
      {layers.map((layer, index) => (
        <span
          key={index}
          className="absolute h-10 w-28 rounded-lg border border-primary/30 bg-primary shadow-sm"
          style={{
            top: layer.top,
            left: layer.left,
            opacity: layer.opacity,
            animation: `effect-depth-drift 3200ms ease-in-out ${layer.delay}ms infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}

function NeonTrace() {
  return (
    <div className="relative h-24 w-44 overflow-hidden rounded-xl bg-foreground">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 176 96" aria-hidden="true">
        <rect
          x="3"
          y="3"
          width="170"
          height="90"
          rx="12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          pathLength="100"
          className="text-primary"
          strokeDasharray="22 78"
          style={{ animation: "effect-neon-trace 2400ms linear infinite" }}
        />
      </svg>
      <div className="grid h-full place-items-center font-mono text-[10px] text-background/70">
        NEON TRACE
      </div>
    </div>
  );
}

function GlassRefraction() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-xl border border-border bg-surface-muted">
      <div className="absolute left-5 top-4 h-3 w-24 rounded-full bg-primary/25" />
      <div className="absolute left-9 top-10 h-3 w-32 rounded-full bg-foreground/15" />
      <div className="absolute left-14 top-16 h-3 w-20 rounded-full bg-accent/35" />
      <span
        className="absolute -inset-y-3 left-8 w-20 rotate-6 rounded-xl border border-white/30 bg-white/15 shadow-lg backdrop-blur-[3px]"
        style={{ animation: "effect-glass-slide 3600ms ease-in-out infinite alternate" }}
      />
    </div>
  );
}

function ParticleOrbit() {
  return (
    <div className="relative grid size-24 place-items-center">
      <span className="absolute size-9 rounded-full bg-primary/20 blur-md" />
      <span className="relative size-6 rounded-full bg-primary shadow-sm" />
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute size-2 rounded-full bg-foreground"
          style={{
            ["--orbit-radius" as string]: `${28 + i * 7}px`,
            animation: `effect-particle-orbit ${2600 + i * 550}ms linear ${i * -500}ms infinite`,
          }}
        />
      ))}
    </div>
  );
}

function AuroraOrbit() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-xl border border-border bg-foreground">
      <span
        className="absolute left-3 top-2 size-20 rounded-full bg-primary/50 blur-2xl"
        style={{ animation: "effect-aurora-a 6200ms ease-in-out infinite alternate" }}
      />
      <span
        className="absolute right-2 top-0 size-20 rounded-full bg-accent/45 blur-2xl"
        style={{ animation: "effect-aurora-b 7200ms ease-in-out infinite alternate" }}
      />
      <span className="relative z-10 grid h-full place-items-center font-display text-sm font-semibold text-background">
        Aurora
      </span>
    </div>
  );
}

function NoisePulse() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-xl border border-border bg-foreground">
      <div className="grid h-full place-items-center font-mono text-[10px] tracking-[0.18em] text-background/70">
        SIGNAL / 08
      </div>
      <span
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent 0 4px, color-mix(in oklch, var(--background) 24%, transparent) 4px 5px)",
          animation: "effect-noise-pulse 2200ms steps(8) infinite",
        }}
      />
      <span
        className="pointer-events-none absolute inset-x-0 h-px bg-primary"
        style={{ animation: "effect-scanline 2200ms linear infinite" }}
      />
    </div>
  );
}


function Card3DOrbit() {
  return (
    <div className="grid h-28 w-52 place-items-center [perspective:500px]">
      <div
        className="relative h-20 w-32 rounded-xl border border-primary/30 bg-surface shadow-lg [transform-style:preserve-3d]"
        style={{ animation: "effect-card-orbit 4200ms ease-in-out infinite" }}
      >
        <span className="absolute inset-3 rounded-lg bg-primary/15 [transform:translateZ(18px)]" />
        <span className="absolute bottom-3 left-3 h-2 w-14 rounded-full bg-primary [transform:translateZ(28px)]" />
      </div>
    </div>
  );
}

function BlobMorph() {
  return (
    <div className="relative grid size-24 place-items-center">
      <span
        className="absolute size-20 bg-primary/30 blur-md"
        style={{ animation: "effect-blob-morph 5200ms ease-in-out infinite" }}
      />
      <span
        className="relative size-16 bg-primary"
        style={{ animation: "effect-blob-morph 5200ms ease-in-out infinite reverse" }}
      />
    </div>
  );
}

function TextScanReveal() {
  return (
    <div className="relative overflow-hidden px-3 py-2">
      <span
        className="font-display text-xl font-semibold tracking-tight"
        style={{ animation: "effect-text-focus 2400ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        Precision motion
      </span>
      <span
        className="absolute inset-y-0 w-px bg-primary shadow-[0_0_12px_var(--primary)]"
        style={{ animation: "effect-text-scan 2400ms cubic-bezier(.32,.72,0,1) infinite" }}
      />
    </div>
  );
}

function GlitchSlice() {
  return (
    <div className="relative grid h-20 w-48 place-items-center overflow-hidden">
      <span className="font-display text-xl font-bold tracking-tight">FABRIK</span>
      <span
        className="absolute font-display text-xl font-bold tracking-tight text-primary"
        style={{ animation: "effect-glitch-a 1800ms steps(8) infinite" }}
      >
        FABRIK
      </span>
      <span
        className="absolute font-display text-xl font-bold tracking-tight text-accent"
        style={{ animation: "effect-glitch-b 1800ms steps(8) infinite" }}
      >
        FABRIK
      </span>
    </div>
  );
}

function PageDepthPush() {
  return (
    <div className="relative h-24 w-48 overflow-hidden rounded-xl border border-border bg-foreground [perspective:500px]">
      <span
        className="absolute inset-2 grid place-items-center rounded-lg bg-surface font-mono text-[9px] text-muted-foreground"
        style={{ animation: "effect-page-out 2600ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        VIEW A
      </span>
      <span
        className="absolute inset-2 grid place-items-center rounded-lg bg-primary font-mono text-[9px] text-primary-foreground"
        style={{ animation: "effect-page-in 2600ms cubic-bezier(.32,.72,0,1) infinite" }}
      >
        VIEW B
      </span>
    </div>
  );
}

function PortalLoader() {
  return (
    <div className="relative grid size-20 place-items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute rounded-full border border-primary"
          style={{
            width: \`\${30 + i * 18}px\`,
            height: \`\${30 + i * 18}px\`,
            opacity: 1 - i * 0.24,
            animation: \`effect-portal-spin \${1400 + i * 500}ms linear \${i * -250}ms infinite\`,
          }}
        />
      ))}
      <span className="size-2 rounded-full bg-primary" />
    </div>
  );
}

function CursorTrail() {
  const ref = useRef<HTMLDivElement>(null);
  const [points, setPoints] = useState<{ id: number; x: number; y: number }[]>([]);

  return (
    <div
      ref={ref}
      onPointerMove={(event) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const next = {
          id: Date.now() + Math.round(event.clientX + event.clientY),
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        };
        setPoints((current) => [...current.slice(-7), next]);
      }}
      onPointerLeave={() => setPoints([])}
      className="relative h-24 w-52 overflow-hidden rounded-xl border border-border bg-surface-muted"
    >
      {points.map((point, index) => (
        <span
          key={point.id}
          className="pointer-events-none absolute size-2 rounded-full bg-primary"
          style={{
            left: point.x - 4,
            top: point.y - 4,
            opacity: (index + 1) / Math.max(points.length, 1),
            transform: \`scale(\${0.45 + index * 0.08})\`,
          }}
        />
      ))}
      <span className="absolute bottom-2 left-3 font-mono text-[8px] text-muted-foreground">
        MOVE POINTER
      </span>
    </div>
  );
}

function KineticLines() {
  return (
    <div className="relative h-24 w-52 overflow-hidden rounded-xl border border-border bg-foreground">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="absolute h-[1px] w-40 bg-primary/70"
          style={{
            top: \`\${12 + i * 14}px\`,
            left: "-40px",
            transform: "rotate(-12deg)",
            animation: \`effect-kinetic-line \${2600 + i * 260}ms linear \${i * -280}ms infinite\`,
          }}
        />
      ))}
    </div>
  );
}
