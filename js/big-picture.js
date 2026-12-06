const COMMENTS_PER_PORTION = 5;

const bigPictureElement = document.querySelector('.big-picture');
const closeButton = bigPictureElement.querySelector('.big-picture__cancel');
const commentsList = bigPictureElement.querySelector('.social__comments');
const commentTemplate = commentsList.querySelector('.social__comment');
const commentCountBlock = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderButton = bigPictureElement.querySelector('.comments-loader');

let commentsShown = 0;
let currentComments = [];

const isEscapeKey = (evt) => evt.key === 'Escape';

const createCommentElement = ({ avatar, name, message }) => {
  const comment = commentTemplate.cloneNode(true);
  const avatarImage = comment.querySelector('.social__picture');
  avatarImage.src = avatar;
  avatarImage.alt = name;
  comment.querySelector('.social__text').textContent = message;
  return comment;
};

const renderMoreComments = () => {
  const fragment = document.createDocumentFragment();
  const nextComments = currentComments.slice(commentsShown, commentsShown + COMMENTS_PER_PORTION);

  nextComments.forEach((comment) => {
    fragment.appendChild(createCommentElement(comment));
  });

  commentsList.appendChild(fragment);
  commentsShown += nextComments.length;

  commentCountBlock.innerHTML = `${commentsShown} из <span class="comments-count">${currentComments.length}</span> комментариев`;

  if (commentsShown >= currentComments.length) {
    commentsLoaderButton.classList.add('hidden');
  } else {
    commentsLoaderButton.classList.remove('hidden');
  }
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
};

function openBigPicture({ url, description, likes, comments }) {
  const image = bigPictureElement.querySelector('.big-picture__img img');
  image.src = url;
  image.alt = description;

  bigPictureElement.querySelector('.likes-count').textContent = likes;
  bigPictureElement.querySelector('.social__caption').textContent = description;

  commentsList.innerHTML = '';
  commentsShown = 0;
  currentComments = comments;

  commentCountBlock.classList.remove('hidden');
  renderMoreComments();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
}

function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

closeButton.addEventListener('click', () => {
  closeBigPicture();
});

commentsLoaderButton.addEventListener('click', () => {
  renderMoreComments();
});

export { openBigPicture };
