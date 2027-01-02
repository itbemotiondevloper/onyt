import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "30559034937031ef00a810a2c6af2e6c",
  worker: defineWorker({
    name: "onyt-site",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-31",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
        "!/*.mp4",
        "!/*.webm",
        "!/*.jpg",
        "!/*.jpeg",
        "!/*.png",
        "!/*.webp",
        "!/*.svg",
        "!/*.ico",
        "!/*.woff2",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});
