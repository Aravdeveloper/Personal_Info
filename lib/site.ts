export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://aravdeveloper.github.io/Personal_Info";
/** Prefix a file in /public with the deployment base path. */
export const asset = (path: string) => `${basePath}${path}`;
/** Turn a hue name from the content files into the matching theme colour. */
export const hueVar = (hue: string) => ({ "--hue": `var(--${hue})` }) as React.CSSProperties;
