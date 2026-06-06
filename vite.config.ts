// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro,
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Deployment target: Vercel (nitro `vercel` preset).
// On Lovable, the sandbox auto-detects and uses its own preset; locally
// `npm run build` will emit a `.vercel/output/` directory that Vercel
// auto-detects (no vercel.json needed).
const isLovableSandbox = !!process.env.LOVABLE_SANDBOX || !!process.env.DEV_SERVER__PROJECT_PATH;

export default defineConfig({
  tanstackStart: {
    // Custom SSR entry (src/server.ts) — Web fetch-style handler, works
    // across nitro presets including vercel.
    server: { entry: "server" },
  },
  ...(isLovableSandbox
    ? {}
    : {
        nitro: {
          preset: "vercel",
        },
      }),
});
