const cardTemplate = document.querySelector('#card-template');

export function updateLikes(card, button, data, userId) {
  const isLiked = data.likes.some((user) => user._id === userId);
  button.classList.toggle('card__item-like-button_active', isLiked);
  button.setAttribute('aria-pressed', String(isLiked));
  card.querySelector('.card__like-count').textContent = data.likes.length;
}

export async function runCardAction(button, action, handleError) {
  if (button.disabled) return;
  button.disabled = true;
  try {
    await action();
  } catch (error) {
    handleError(error);
  } finally {
    button.disabled = false;
  }
}

export function isCardLiked(button) {
  return button.classList.contains('card__item-like-button_active');
}

export function removeCard(card) {
  card.remove();
}

export function insertCard(list, card, prepend = false) {
  if (prepend) list.prepend(card);
  else list.append(card);
}

export function createCard(data, userId, { onDelete, onLike, onImage, onInfo }) {
  const card = cardTemplate.content.querySelector('.card__item').cloneNode(true);
  const image = card.querySelector('.card__item-image');
  const deleteButton = card.querySelector('.card__item-thrash');
  const likeButton = card.querySelector('.card__item-like-button');

  image.src = data.link;
  image.alt = data.name;
  card.querySelector('.card__item-title').textContent = data.name;
  updateLikes(card, likeButton, data, userId);

  if (data.owner._id === userId) {
    deleteButton.addEventListener('click', () => onDelete(data._id, card, deleteButton));
  } else {
    deleteButton.remove();
  }

  image.addEventListener('click', () => onImage(data));
  likeButton.addEventListener('click', () => onLike(data._id, card, likeButton));
  card.querySelector('.card__control-button_type_info').addEventListener('click', () => onInfo(data._id));
  return card;
}