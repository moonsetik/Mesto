const cardTemplate = document.querySelector('#card-template');

export function updateLikes(card, data, userId) {
  const button = card.querySelector('.card__item-like-button');
  const isLiked = data.likes.some((user) => user._id === userId);
  button.classList.toggle('card__item-like-button_active', isLiked);
  button.setAttribute('aria-pressed', String(isLiked));
  card.querySelector('.card__like-count').textContent = data.likes.length;
}

export function createCard(data, userId, { onDelete, onLike, onImage, onInfo }) {
  const card = cardTemplate.content.querySelector('.card__item').cloneNode(true);
  const image = card.querySelector('.card__item-image');
  const deleteButton = card.querySelector('.card__item-thrash');
  const likeButton = card.querySelector('.card__item-like-button');

  image.src = data.link;
  image.alt = data.name;
  card.querySelector('.card__item-title').textContent = data.name;
  updateLikes(card, data, userId);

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