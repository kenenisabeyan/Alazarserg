import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveSiteOrigin() {
  const raw =
    process.env.VITE_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    process.env.URL ||
    process.env.DEPLOY_PRIME_URL ||
    process.env.CF_PAGES_URL ||
    '';

  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function openGraphAbsoluteUrlPlugin() {
  return {
    name: 'open-graph-absolute-url',
    transformIndexHtml(html) {
      const origin = resolveSiteOrigin();
      if (!origin) return html;

      const canonicalUrl = `${origin}/`;
      const absoluteOgImage = `${origin}/og-teri.jpg?v=1`;

      const withAbsoluteImages = html
        .replace(/\/og-teri\.jpg\?v=1/g, absoluteOgImage)
        .replace(/"url": "\/"/g, `"url": "${canonicalUrl}"`);

      return withAbsoluteImages.replace(
        '<meta property="og:type" content="website" />',
        `<link rel="canonical" href="${canonicalUrl}" />\n    <meta property="og:type" content="website" />\n    <meta property="og:url" content="${canonicalUrl}" />`
      );
    }
  };
}

export default defineConfig({
  plugins: [react(), openGraphAbsoluteUrlPlugin()],
  build: {
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'icons-vendor': ['lucide-react']
        }
      }
    }
  },
  server: {
    host: true,
    port: 3000
  }
});
