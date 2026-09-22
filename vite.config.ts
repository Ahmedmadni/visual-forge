// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    build: {
      rolldownOptions: {
        output: {
          manualChunks(id) {
            const path = id.replaceAll("\\", "/");
            if (path.includes("/src/data/generated-catalog.ts")) return "generated-concepts";
            const phase = path.match(/\/src\/data\/verified-assets-phase(\d+[a-z]?)\.ts$/)?.[1];
            if (phase) return `verified-manifest-phase${phase}`;
            if (path.endsWith("/src/data/verified-assets.ts")) return "verified-manifest-phase1";
            return undefined;
          },
        },
      },
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
