const handleEscape = (event) => {
  if (event.key === 'Escape') {
    const popup = document.querySelector('.popup_active');
    if (popup) closeModalWindow(popup);
  }
};

export function openModalWindow(popup) {
  popup.classList.add('popup_active');
  document.addEventListener('keydown', handleEscape);
}

export function closeModalWindow(popup) {
  popup.classList.remove('popup_active');
  document.removeEventListener('keydown', handleEscape);
}
export function enableModalClosing(popup) {
  popup.addEventListener('click', (event) => {
    if (event.target === popup || event.target.closest('.popup__escape-button')) {
      closeModalWindow(popup);
    }
  });
}
