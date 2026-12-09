export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mahsanasiry.github.io/portfolio").replace(/\/$/, "");

/** Next.js does not prefix files from /public with basePath, so we do it here. */
export const asset = (path: string) => `${basePath}${path}`;
