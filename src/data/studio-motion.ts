/** Shared finite entrance effects: gallery and exported HTML use identical motion. */
export const studioMotionFrames = {
  "ink-rise":
    "from{opacity:0;transform:translateY(20px);clip-path:inset(100% 0 0 0)}to{opacity:1;transform:translateY(0);clip-path:inset(0)}",
  "aperture-open": "from{clip-path:circle(0% at 50% 50%)}to{clip-path:circle(75% at 50% 50%)}",
  "ribbon-drop":
    "from{opacity:0;transform:translateY(-35px) rotate(-8deg);transform-origin:top}to{opacity:1;transform:translateY(0) rotate(0);transform-origin:top}",
  "soft-land":
    "0%{opacity:0;transform:translateY(-30px) scale(.92,1.08)}65%{opacity:1;transform:translateY(4px) scale(1.04,.96)}100%{opacity:1;transform:translateY(0) scale(1)}",
} as const;
