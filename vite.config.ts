import path from "node:path";
import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";

export default defineConfig({
  resolve: {
    alias: {
      "@firebase/firestore": path.resolve(
        import.meta.dirname,
        "node_modules/@firebase/firestore/dist/index.esm.js"
      ),
    },
  },
  plugins: [
    vinext(),
    {
      name: "fix-workers-eval",
      renderChunk(code) {
        if (
          code.includes("Function(`return this`)()") ||
          code.includes('Function("return this")()') ||
          code.includes("Function('return this')()")
        ) {
          return code
            .replace(/Function\(`return this`\)\(\)/g, "globalThis")
            .replace(/Function\("return this"\)\(\)/g, "globalThis")
            .replace(/Function\('return this'\)\(\)/g, "globalThis");
        }
        return null;
      },
    },
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
});
