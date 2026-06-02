export type PlatformId =
  | "instagram"
  | "facebook"
  | "tiktok"
  | "threads"
  | "youtube"
  | "twitter"
  | "spotify"
  | "telegram"
  | "linkedin"
  | "whatsapp"
  | "twitch"
  | "kick";

export interface Platform {
  id: PlatformId;
  name: string;
  color: string;
  gradient: string;
  icon:
    | "instagram"
    | "facebook"
    | "youtube"
    | "tiktok"
    | "twitter"
    | "telegram"
    | "twitch"
    | "linkedin"
    | "threads"
    | "spotify"
    | "whatsapp"
    | "kick";
  tag: string;
  headline: string;
  description: string;
}

/** First N cards visible on homepage scroll row */
export const PLATFORMS_VISIBLE_INITIALLY = 4;

export const PLATFORMS: Platform[] = [
  {
    id: "instagram",
    name: "Instagram",
    color: "#E1306C",
    gradient:
      "linear-gradient(135deg, #f9ce34 0%, #e1306c 48%, #833ab4 100%)",
    icon: "instagram",
    tag: "INSTAGRAM",
    headline: "Followers, likes dhe views për profilin tënd",
    description: "Rrit audiencën në Instagram — postime, Reels dhe profile.",
  },
  {
    id: "facebook",
    name: "Facebook",
    color: "#1877F2",
    gradient: "linear-gradient(135deg, #1877f2 0%, #0d65d9 100%)",
    icon: "facebook",
    tag: "FACEBOOK",
    headline: "Likes dhe followers për faqe dhe postime",
    description: "Më shumë besueshmëri për faqen ose profilin tënd në Facebook.",
  },
  {
    id: "tiktok",
    name: "TikTok",
    color: "#010101",
    gradient:
      "linear-gradient(135deg, #121212 0%, #121212 40%, #25f4ee 72%, #fe2c55 100%)",
    icon: "tiktok",
    tag: "TIKTOK",
    headline: "Followers dhe views për video TikTok",
    description: "Bëhu viral më shpejt me followers, likes dhe views TikTok.",
  },
  {
    id: "threads",
    name: "Threads",
    color: "#000000",
    gradient: "linear-gradient(135deg, #000000 0%, #333333 100%)",
    icon: "threads",
    tag: "THREADS",
    headline: "Followers dhe likes për Threads",
    description: "Rrit profilin në Threads me followers dhe likes.",
  },
  {
    id: "youtube",
    name: "YouTube",
    color: "#FF0000",
    gradient: "linear-gradient(135deg, #ff0000 0%, #cc0000 100%)",
    icon: "youtube",
    tag: "YOUTUBE",
    headline: "Subscribers dhe views për kanalin tënd",
    description: "Rrit kanalin YouTube me subscribers, likes dhe views.",
  },
  {
    id: "twitter",
    name: "X (Twitter)",
    color: "#000000",
    gradient: "linear-gradient(135deg, #000000 0%, #333333 100%)",
    icon: "twitter",
    tag: "X / TWITTER",
    headline: "Followers dhe likes për profilin X",
    description: "Rrit prezencën tënde në X me followers dhe angazhim.",
  },
  {
    id: "spotify",
    name: "Spotify",
    color: "#1DB954",
    gradient: "linear-gradient(135deg, #1db954 0%, #169c46 100%)",
    icon: "spotify",
    tag: "SPOTIFY",
    headline: "Followers dhe plays për Spotify",
    description: "Më shumë dëgjues dhe followers për artistët dhe playlist.",
  },
  {
    id: "telegram",
    name: "Telegram",
    color: "#2AABEE",
    gradient: "linear-gradient(135deg, #229ed9 0%, #0088cc 100%)",
    icon: "telegram",
    tag: "TELEGRAM",
    headline: "Members për kanale dhe grupe",
    description: "Shto members në kanalin ose grupin tënd Telegram.",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    color: "#0A66C2",
    gradient: "linear-gradient(135deg, #0a66c2 0%, #004182 100%)",
    icon: "linkedin",
    tag: "LINKEDIN",
    headline: "Followers dhe likes profesionale",
    description: "Rrit profilin LinkedIn për networking dhe biznes.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    color: "#25D366",
    gradient: "linear-gradient(135deg, #25d366 0%, #128c7e 100%)",
    icon: "whatsapp",
    tag: "WHATSAPP",
    headline: "Members për kanale WhatsApp",
    description: "Rrit anëtarët e kanalit tënd WhatsApp.",
  },
  {
    id: "twitch",
    name: "Twitch",
    color: "#9146FF",
    gradient: "linear-gradient(135deg, #9146ff 0%, #6441a5 100%)",
    icon: "twitch",
    tag: "TWITCH",
    headline: "Followers dhe views për stream",
    description: "Rrit kanalin Twitch me followers dhe views për livestream.",
  },
  {
    id: "kick",
    name: "Kick",
    color: "#53FC18",
    gradient: "linear-gradient(135deg, #53fc18 0%, #0a0f1a 100%)",
    icon: "kick",
    tag: "KICK",
    headline: "Followers dhe views për Kick",
    description: "Rrit kanalin Kick me followers dhe shikime stream.",
  },
];

export function getPlatform(id: string): Platform | undefined {
  return PLATFORMS.find((p) => p.id === id);
}
