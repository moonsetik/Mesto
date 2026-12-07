import { getUserInfo, getCardList, setUserInfo, setUserAvatar, addCard, deleteCard, changeLike } from './components/api.js';
import { createCard, updateLikes } from './components/card.js';
import { openModalWindow, closeModalWindow } from './components/modal.js';
import { enableValidation, clearValidation } from './components/validation.js';

const profilePopup = document.querySelector('#popup_profile');
const placePopup = document.querySelector('#popup_place');
const avatarPopup = document.querySelector('#popup_avatar');
const imagePopup = document.querySelector('#popup_image');
const confirmPopup = document.querySelector('#popup_confirm');
const infoPopup = document.querySelector('#popup_info');
const profileForm = profilePopup.querySelector('form');
const placeForm = placePopup.querySelector('form');
const avatarForm = avatarPopup.querySelector('form');
const confirmForm = confirmPopup.querySelector('form');
const profileName = document.querySelector('.profile__name');
const profileAbout = document.querySelector('.profile__workplace');
const profileAvatar = document.querySelector('.profile__avatar-image');
const cardsList = document.querySelector('.card__items');
const popupImage = imagePopup.querySelector('.popup__image');
const popupCaption = imagePopup.querySelector('.popup__image-description');
const infoList = infoPopup.querySelector('.popup__info-list');
const usersList = infoPopup.querySelector('.popup__users-list');
const definitionTemplate = document.querySelector('#popup-info-definition-template');
const userTemplate = document.querySelector('#popup-info-user-preview-template');
const validationConfig = {
  formSelector: '.popup__form',
  inputSelector: '.popup__input',
  submitButtonSelector: '.popup__button',
  inactiveButtonClasses: ['popup__button_disabled', 'popup__save-button_disabled'],
  inputErrorClass: 'form__input_type_error',
  errorClass: 'form__input-error_active',
};
let userId;
let selectedCard;
let infoRequestId = 0;

function handleError(error) {
  console.error(error);
}

function renderUser(user) {
  profileName.textContent = user.name;
  profileAbout.textContent = user.about;
  profileAvatar.src = user.avatar;
}

function handleImage(data) {
  popupImage.src = data.link;
  popupImage.alt = data.name;
  popupCaption.textContent = data.name;
  openModalWindow(imagePopup);
}

function handleDelete(cardId, card) {
  if (confirmForm.getAttribute('aria-busy') === 'true') return;
  selectedCard = { cardId, card };
  openModalWindow(confirmPopup);
}

function handleLike(cardId, card, button) {
  if (button.disabled) return;
  button.disabled = true;
  changeLike(cardId, button.classList.contains('card__item-like-button_active'))
    .then((data) => updateLikes(card, data, userId))
    .catch(handleError)
    .finally(() => { button.disabled = false; });
}

function formatDate(date) {
  return date.toLocaleDateString('ru-RU', { year: 'numeric', month: 'long', day: 'numeric' });
}

function createInfoString(label, value) {
  const element = definitionTemplate.content.firstElementChild.cloneNode(true);
  element.querySelector('dt').textContent = label;
  element.querySelector('dd').textContent = value;
  return element;
}

function createUserPreview(user) {
  const element = userTemplate.content.firstElementChild.cloneNode(true);
  const image = element.querySelector('img');
  image.src = user.avatar;
  image.alt = user.name;
  element.querySelector('span').textContent = user.name;
  return element;
}

function handleInfo(cardId) {
  const requestId = ++infoRequestId;
  getCardList()
    .then((cards) => {
      if (requestId !== infoRequestId || document.querySelector('.popup_active')) return;
      const data = cards.find((card) => card._id === cardId);
      if (!data) throw new Error('Карточка не найдена');
      infoList.replaceChildren(
        createInfoString('Название:', data.name),
        createInfoString('Автор:', data.owner.name),
        createInfoString('Дата создания:', formatDate(new Date(data.createdAt))),
        createInfoString('Количество лайков:', data.likes.length),
      );
      usersList.replaceChildren(...data.likes.map(createUserPreview));
      openModalWindow(infoPopup);
    })
    .catch(handleError);
}

function renderCard(data, prepend = false) {
  const card = createCard(data, userId, { onDelete: handleDelete, onLike: handleLike, onImage: handleImage, onInfo: handleInfo });
  if (prepend) cardsList.prepend(card);
  else cardsList.append(card);
}

function submitForm(form, popup, loadingText, request, onSuccess) {
  const button = form.querySelector('[type="submit"]');
  if (button.disabled || form.getAttribute('aria-busy') === 'true') return;
  form.setAttribute('aria-busy', 'true');
  const inputs = Array.from(form.querySelectorAll('input'));
  inputs.forEach((input) => { input.readOnly = true; });
  const text = button.textContent;
  button.textContent = loadingText;
  button.disabled = true;
  request()
    .then((data) => {
      onSuccess(data);
      closeModalWindow(popup);
    })
    .catch(handleError)
    .finally(() => {
      button.textContent = text;
      form.removeAttribute('aria-busy');
      inputs.forEach((input) => { input.readOnly = false; });
      button.disabled = button.classList.contains('popup__button_disabled');
    });
}

document.querySelectorAll('.popup').forEach((popup) => {
  popup.querySelector('.popup__escape-button').addEventListener('click', () => closeModalWindow(popup));
  popup.addEventListener('click', (event) => {
    if (event.target === popup) closeModalWindow(popup);
  });
});

document.querySelector('.profile__edit-button').addEventListener('click', () => {
  if (!userId) return;
  profileForm.elements.name.value = profileName.textContent;
  profileForm.elements.about.value = profileAbout.textContent;
  clearValidation(profileForm, validationConfig);
  openModalWindow(profilePopup);
});

document.querySelector('.profile__add-button').addEventListener('click', () => {
  if (!userId) return;
  placeForm.reset();
  clearValidation(placeForm, validationConfig);
  openModalWindow(placePopup);
});

document.querySelector('.profile__avatar').addEventListener('click', () => {
  if (!userId) return;
  avatarForm.reset();
  clearValidation(avatarForm, validationConfig);
  openModalWindow(avatarPopup);
});

profileForm.addEventListener('submit', (event) => {
  event.preventDefault();
  submitForm(profileForm, profilePopup, 'Сохранение…', () => setUserInfo({ name: profileForm.elements.name.value, about: profileForm.elements.about.value }), renderUser);
});

avatarForm.addEventListener('submit', (event) => {
  event.preventDefault();
  submitForm(avatarForm, avatarPopup, 'Сохранение…', () => setUserAvatar({ avatar: avatarForm.elements.avatar.value }), renderUser);
});

placeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  submitForm(placeForm, placePopup, 'Создание…', () => addCard({ name: placeForm.elements.name.value, link: placeForm.elements.link.value }), (data) => renderCard(data, true));
});

confirmForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!selectedCard) return;
  const { cardId, card } = selectedCard;
  submitForm(confirmForm, confirmPopup, 'Удаление…', () => deleteCard(cardId), () => { card.remove(); selectedCard = undefined; });
});

enableValidation(validationConfig);
Promise.all([getCardList(), getUserInfo()])
  .then(([cards, user]) => {
    userId = user._id;
    renderUser(user);
    cards.forEach((card) => renderCard(card));
  })
  .catch(handleError);