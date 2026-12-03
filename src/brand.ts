/** Instagram account the videos are made for. Shown as a subtle watermark and used in captions. */
export const HANDLE = "checksmatedaily";

/**
 * "Comment TRAPS → free PDF" call to action in trap/defense videos and captions (not quizzes).
 * Turn on only once the DM automation works (repo variable FREE_PDF_URL set and tested), then run `npm run voice`.
 */
export const GUIDE_CTA = false;
/** What the free PDF is called in the videos and captions. */
export const GUIDE_NAME = "30 traps + how to stop them";

/** Our site (AI chess coach). Quiz videos end with it on screen + in the voice, captions point to the bio link. */
export const SITE = "chessenpai.com";
export const SITE_CTA = true;
/** Site link with UTM tags, so visits from each platform show up separately in the site's analytics. */
export const siteUrl = (source: "instagram" | "youtube", campaign: string) =>
  `https://${SITE}/?utm_source=${source}&utm_medium=social&utm_campaign=${encodeURIComponent(campaign)}`;
