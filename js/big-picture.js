import { isEscapeKey } from './util.js';

const COMMENTS_PER_PORTION = 5;

const bigPictureElement = document.querySelector('.big-picture');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const commentTemplateElement = commentsListElement.querySelector('.social__comment');
const commentCountElement = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderButtonElement = bigPictureElement.querySelector('.comments-loader');
const imageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const captionElement = bigPictureElement.querySelector('.social__caption');

let commentsShown = 0;
let currentComments = [];

const createCommentElement = ({ avatar, name, message }) => {
  const commentElement = commentTemplateElement.cloneNode(true);
  const avatarImageElement = commentElement.querySelector('.social__picture');
  avatarImageElement.src = avatar;
  avatarImageElement.alt = name;
  commentElement.querySelector('.social__text').textContent = message;
  return commentElement;
};

const renderMoreComments = () => {
  const fragment = document.createDocumentFragment();
  const nextComments = currentComments.slice(commentsShown, commentsShown + COMMENTS_PER_PORTION);

  nextComments.forEach((comment) => {
    fragment.appendChild(createCommentElement(comment));
  });

  commentsListElement.appendChild(fragment);
  commentsShown += nextComments.length;

  commentCountElement.innerHTML = `${commentsShown} из <span class="comments-count">${currentComments.length}</span> комментариев`;

  if (commentsShown >= currentComments.length) {
    commentsLoaderButtonElement.classList.add('hidden');
  } else {
    commentsLoaderButtonElement.classList.remove('hidden');
  }
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
};

const onCloseButtonClick = () => closeBigPicture();

const onCommentsLoaderButtonClick = () => renderMoreComments();

function openBigPicture({ url, description, likes, comments }) {
  imageElement.src = url;
  imageElement.alt = description;

  likesCountElement.textContent = likes;
  captionElement.textContent = description;

  commentsListElement.innerHTML = '';
  commentsShown = 0;
  currentComments = comments;

  commentCountElement.classList.remove('hidden');
  renderMoreComments();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  closeButtonElement.addEventListener('click', onCloseButtonClick);
  commentsLoaderButtonElement.addEventListener('click', onCommentsLoaderButtonClick);
}

function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  closeButtonElement.removeEventListener('click', onCloseButtonClick);
  commentsLoaderButtonElement.removeEventListener('click', onCommentsLoaderButtonClick);
}

export { openBigPicture };
