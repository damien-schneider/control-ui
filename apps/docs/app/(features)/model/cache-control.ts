/** For responses derived from the deployed catalog: the CDN keeps them until the next deployment, browsers revalidate. */
export const catalogCacheControl = "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800";
