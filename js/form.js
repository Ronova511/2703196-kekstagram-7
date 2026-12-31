import { resetScale, addScaleHandlers, removeScaleHandlers } from './scale.js';
import { resetEffects, addEffectsHandlers, removeEffectsHandlers } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';
import { isEscapeKey } from './util.js';
import { renderPreview, resetPreview } from './preview.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const VALID_SYMBOLS = /^#[a-zа-яё0-9]{1,19}$/i;

const ErrorText = {
  INVALID_COUNT: `Максимум ${MAX_HASHTAG_COUNT} хэш-тегов`,
  NOT_UNIQUE: 'Хэш-теги не должны повторяться',
  INVALID_PATTERN: 'Неправильный хэш-тег',
  INVALID_COMMENT: `Длина комментария не может быть больше ${MAX_COMMENT_LENGTH} символов`,
};

const formElement = document.querySelector('.img-upload__form');
const fileInputElement = formElement.querySelector('.img-upload__input');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const cancelButtonElement = formElement.querySelector('.img-upload__cancel');
const hashtagInputElement = formElement.querySelector('.text__hashtags');
const commentInputElement = formElement.querySelector('.text__description');
const submitButtonElement = formElement.querySelector('.img-upload__submit');

const pristine = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const isTextFieldFocused = () =>
  document.activeElement === hashtagInputElement ||
  document.activeElement === commentInputElement;

const normalizeTags = (tagString) => tagString
  .trim()
  .split(' ')
  .filter((tag) => tag.length);

// проверки хэш тэгов
const hasValidTags = (value) => normalizeTags(value).every((tag) => VALID_SYMBOLS.test(tag));

const hasValidCount = (value) => normalizeTags(value).length <= MAX_HASHTAG_COUNT;

const hasUniqueTags = (value) => {
  const lowerCaseTags = normalizeTags(value).map((tag) => tag.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};

// Проверка длины комментария
const hasValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagInputElement, hasValidCount, ErrorText.INVALID_COUNT, 3, true);
pristine.addValidator(hashtagInputElement, hasUniqueTags, ErrorText.NOT_UNIQUE, 2, true);
pristine.addValidator(hashtagInputElement, hasValidTags, ErrorText.INVALID_PATTERN, 1, true);
pristine.addValidator(commentInputElement, hasValidComment, ErrorText.INVALID_COMMENT);

const setButtonsDisabled = (isDisabled) => {
  submitButtonElement.disabled = isDisabled;
  cancelButtonElement.disabled = isDisabled;
};

const onDocumentKeydown = (evt) => {
  if (isEscapeKey(evt) && !isTextFieldFocused() && !submitButtonElement.disabled) {
    evt.preventDefault();
    closeModal();
  }
};

const onCancelButtonClick = (evt) => {
  evt.preventDefault();

  if (!submitButtonElement.disabled) {
    closeModal();
  }
};

const onFormSubmit = async (evt) => {
  evt.preventDefault();

  if (submitButtonElement.disabled || !pristine.validate()) {
    return;
  }

  const formData = new FormData(formElement);
  setButtonsDisabled(true);

  try {
    await sendData(formData);
  } catch (err) {
    showErrorMessage();
    return;
  } finally {
    setButtonsDisabled(false);
  }

  closeModal();
  showSuccessMessage();
};

const openModal = () => {
  overlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  formElement.addEventListener('submit', onFormSubmit);
  addScaleHandlers();
  addEffectsHandlers();
};

function closeModal() {
  formElement.reset();
  resetEffects();
  resetScale();
  resetPreview();
  pristine.reset();
  overlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', onCancelButtonClick);
  formElement.removeEventListener('submit', onFormSubmit);
  removeScaleHandlers();
  removeEffectsHandlers();
}

const onFileInputChange = () => {
  const file = fileInputElement.files[0];

  if (file) {
    renderPreview(file);
    openModal();
  }
};

fileInputElement.addEventListener('change', onFileInputChange);
