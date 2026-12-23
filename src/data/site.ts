/* ==========================================================================
   site.ts - Values resolved at build time and shared across sectors.
   ========================================================================== */

/** Current year in Semarang (WIB) on the day the site is built. */
export const YEAR = new Intl.DateTimeFormat('en', {
  year: 'numeric',
  timeZone: 'Asia/Jakarta'
}).format(new Date());
