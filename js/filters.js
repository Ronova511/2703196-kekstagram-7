import { renderThumbnails } from './thumbnails.js';
import { debounce } from './util.js';

const RANDOM_PHOTO_COUNT = 10;
const RERENDER_DELAY = 500;
const ACTIVE_FILTER_CLASS = 'img-filters__button--active';

const Filter = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersElement = document.querySelector('.img-filters');

const getRandomPhotos = (photos) => {
  const shuffledPhotos = [...photos];
  const photoCount = Math.min(RANDOM_PHOTO_COUNT, shuffledPhotos.length);

  for (let i = 0; i < photoCount; i++) {
    const randomIndex = i + Math.floor(Math.random() * (shuffledPhotos.length - i));
    [shuffledPhotos[i], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[i]];
  }

  return shuffledPhotos.slice(0, photoCount);
};

const getDiscussedPhotos = (photos) => [...photos].sort((firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length);

const getFilteredPhotos = (photos, filter) => {
  switch (filter) {
    case Filter.RANDOM:
      return getRandomPhotos(photos);
    case Filter.DISCUSSED:
      return getDiscussedPhotos(photos);
    default:
      return photos;
  }
};

const initFilters = (photos) => {
  let activeButtonElement = filtersElement.querySelector(`#${Filter.DEFAULT}`);

  const renderFilteredPhotos = debounce((filter) => {
    renderThumbnails(getFilteredPhotos(photos, filter));
  }, RERENDER_DELAY);

  const onFiltersClick = (evt) => {
    const buttonElement = evt.target.closest('.img-filters__button');

    if (!buttonElement || buttonElement === activeButtonElement) {
      return;
    }

    activeButtonElement.classList.remove(ACTIVE_FILTER_CLASS);
    buttonElement.classList.add(ACTIVE_FILTER_CLASS);
    activeButtonElement = buttonElement;

    renderFilteredPhotos(buttonElement.id);
  };

  renderThumbnails(photos);
  filtersElement.classList.remove('img-filters--inactive');
  filtersElement.addEventListener('click', onFiltersClick);
};

export { initFilters };
