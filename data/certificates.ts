import type { Certificate } from "./types";

/**
 * Scans of real documents only (recruiting licence, trade licence, memberships…).
 * Put images in public/images/certificates/ (blur personal numbers first) and PDFs in public/docs/.
 * The RL-2827 licence card on the site is built from data/site.ts and does not need a scan to appear.
 */
export const certificates: Certificate[] = [];
