const imageElement = document.querySelector('.img-upload__preview img');
const previewElements = document.querySelectorAll('.effects__preview');
const defaultImageSrc = imageElement.src;

let previewUrl = null;

const releasePreviewUrl = () => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }
};

const renderPreview = (file) => {
  releasePreviewUrl();
  previewUrl = URL.createObjectURL(file);
  imageElement.src = previewUrl;

  previewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const resetPreview = () => {
  releasePreviewUrl();
  imageElement.src = defaultImageSrc;

  previewElements.forEach((previewElement) => {
    previewElement.style.backgroundImage = '';
  });
};

export { renderPreview, resetPreview };
