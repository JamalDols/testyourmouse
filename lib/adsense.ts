export const ADSENSE_CLIENT = "ca-pub-7341280665681657";

// Ad unit IDs from AdSense > Ads > By ad unit. A unit without an ID renders nothing.
export const AD_SLOTS = {
  content: process.env.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT,
  bottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM,
};
