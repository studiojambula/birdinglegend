import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { readdirSync } from "node:fs";
import { resolve } from "node:path";

function htmlEntries(directory = ".") {
  const entries = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ["node_modules", "dist", "public", "src"].includes(entry.name)) continue;
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) entries.push(...htmlEntries(path));
    else if (entry.name.endsWith(".html")) entries.push(path);
  }
  return entries;
}

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: { input: htmlEntries() },
  },
});
