import { openBigPicture } from './big-picture.js';

const picturesContainerElement = document.querySelector('.pictures');
const pictureTemplateElement = document.querySelector('#picture')
  .content
  .querySelector('.picture');

const createThumbnail = (photo) => {
  const { url, description, likes, comments } = photo;
  const thumbnailElement = pictureTemplateElement.cloneNode(true);

  const imageElement = thumbnailElement.querySelector('.picture__img');
  imageElement.src = url;
  imageElement.alt = description;

  thumbnailElement.querySelector('.picture__likes').textContent = likes;
  thumbnailElement.querySelector('.picture__comments').textContent = comments.length;

  thumbnailElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return thumbnailElement;
};

const renderThumbnails = (photos) => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    const thumbnailElement = createThumbnail(photo);
    fragment.appendChild(thumbnailElement);
  });

  picturesContainerElement.querySelectorAll('.picture').forEach((pictureElement) => pictureElement.remove());
  picturesContainerElement.appendChild(fragment);
};

export { renderThumbnails };
