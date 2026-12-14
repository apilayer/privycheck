import { BASE_PATH } from "./basePath";

/** The clean public URL of the tool, used for the canonical, social tags and sitemap. */
export const SITE_URL = `${(process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://apilayer.com").replace(/\/$/, "")}${BASE_PATH || "/devtools/privycheck"}`;
