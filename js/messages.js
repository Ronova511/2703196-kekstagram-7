import { isEscapeKey } from './util.js';

const DATA_ERROR_TEXT = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

const successTemplateElement = document.querySelector('#success').content.querySelector('.success');
const errorTemplateElement = document.querySelector('#error').content.querySelector('.error');

const showDataError = () => {
  const messageElement = document.createElement('p');
  messageElement.classList.add('data-error');
  messageElement.setAttribute('role', 'alert');
  messageElement.textContent = DATA_ERROR_TEXT;
  document.body.appendChild(messageElement);
};

const showMessage = (templateElement) => {
  const messageElement = templateElement.cloneNode(true);
  const buttonElement = messageElement.querySelector('button');

  const onDocumentKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopImmediatePropagation();
      closeMessage();
    }
  };

  const onMessageClick = (evt) => {
    if (evt.target === messageElement || evt.target === buttonElement) {
      closeMessage();
    }
  };

  function closeMessage() {
    document.removeEventListener('keydown', onDocumentKeydown, true);
    messageElement.removeEventListener('click', onMessageClick);
    messageElement.remove();
  }

  document.body.appendChild(messageElement);
  document.addEventListener('keydown', onDocumentKeydown, true);
  messageElement.addEventListener('click', onMessageClick);
  buttonElement.focus();
};

const showSuccessMessage = () => showMessage(successTemplateElement);
const showErrorMessage = () => showMessage(errorTemplateElement);

export { showDataError, showSuccessMessage, showErrorMessage };
