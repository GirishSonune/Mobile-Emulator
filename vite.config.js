import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile'; // 👈 Import the plugin

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    viteSingleFile() // 👈 Add the plugin here
  ],
  // Optional: Ensure all assets are treated as base64 for embedding
  build: {
    assetsInlineLimit: 100000000, // Very large limit to include all assets
  }
});