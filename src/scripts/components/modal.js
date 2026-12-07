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
  if (!popup.classList.contains('popup_active')) return;
  popup.classList.remove('popup_active');
  document.removeEventListener('keydown', handleEscape);
}