/**
 * Origin of the R2 bucket that serves the films, which are too heavy to ship with every deploy.
 * The same in every environment. astro.config.mjs allows it in the page's media-src. Posters and
 * captions stay in public/media: a captions file from another origin would need CORS.
 */
export const MEDIA_ORIGIN = "https://media.reventailab.com";
