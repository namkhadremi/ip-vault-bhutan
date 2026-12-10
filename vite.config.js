import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this project from /ip-vault-bhutan/.
// If you use a different repository name, change the base below.
export default defineConfig({
  plugins: [react()],
  base: "/ip-vault-bhutan/",
});