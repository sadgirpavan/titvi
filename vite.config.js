import { defineConfig } from "vite";

// Relative base: the same build works inside the Android app and on any web host.
export default defineConfig({ base: "./", build: { outDir: "dist", target: "es2021" } });
