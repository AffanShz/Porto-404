// astro.config.mjs — Static output: deployable to Vercel / Netlify / GH Pages as-is.
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Public origin for canonical + og:image URLs. Change this one line on a domain move.
  site: 'https://affanshz.my.id',
  output: 'static'
});
