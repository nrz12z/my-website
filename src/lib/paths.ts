const BASE_PATH = process.env.NODE_ENV === "production" ? "/my-website" : "";

/**
 * Prepends the GitHub Pages project basePath in production static exports
 * while keeping root-relative paths intact for local `next dev`.
 */
export function withBasePath(assetPath: string): string {
  if (!assetPath.startsWith("/")) return assetPath;
  return `${BASE_PATH}${assetPath}`;
}
