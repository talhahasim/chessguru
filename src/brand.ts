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
/**
 * Site name on screen / in the voice / in the IG caption of quiz Reels. OFF: the first two Reels with it (#61, #62,
 * Dec 3) were held at ~200 reach (v1 quizzes ~1150) although #62 was watched 86%: Instagram seems to hold back Reels
 * that send viewers off the app. The site stays in the YouTube descriptions (SITE_CTA) and the IG bio.
 */
export const SITE_IN_REELS = false;
/**
 * Link-free call to action in quiz Reels: "Want an AI chess coach? Tap my profile" (outro + voice + caption).
 * No URL or site name, so the Reel doesn't send viewers off the app; the profile's bio link does that.
 */
export const PROFILE_CTA = false;
/**
 * Quiz Reels end with a follow reason instead of the coach ask: "Follow for a new quiz every day!" (outro + voice).
 * User's choice, Jan 1 (follower growth had stalled at ~40 with 4-5 profile visits a week). Test from #118.
 */
export const FOLLOW_CTA = true;
/** Site link with UTM tags, so visits from each platform show up separately in the site's analytics. */
export const siteUrl = (source: "instagram" | "youtube", campaign: string) =>
  `https://${SITE}/?utm_source=${source}&utm_medium=social&utm_campaign=${encodeURIComponent(campaign)}`;
