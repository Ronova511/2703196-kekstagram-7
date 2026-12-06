import { generatePhotos } from './data.js';

generatePhotos();

import { renderThumbnails } from './thumbnails.js';

const photos = generatePhotos();
renderThumbnails(photos);
