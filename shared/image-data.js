// Shared by the admin panel and the server: photos uploaded in the admin are converted to small
// WebP files and stored as data URIs, so they live in Redis and need no separate file hosting.
export const DATA_WEBP = /^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/;
// ~90 KB of image once encoded. The browser converter aims well below this.
export const MAX_DATA_URI_LENGTH = 120000;

export const isDataImage = (value) => typeof value === 'string' && value.startsWith('data:');
export const isValidDataImage = (value) => value.length <= MAX_DATA_URI_LENGTH && DATA_WEBP.test(value);
