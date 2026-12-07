const config = {
  baseUrl: 'https://mesto.nomoreparties.co/v1/apf-cohort-203',
  headers: {
    authorization: import.meta.env.VITE_MESTO_TOKEN || '',
    'Content-Type': 'application/json',
  },
};

const getResponseData = (res) => res.ok ? res.json() : Promise.reject(new Error(`Ошибка: ${res.status}`));

const request = (path, method = 'GET', data) => fetch(`${config.baseUrl}${path}`, {
  method,
  headers: config.headers,
  ...(data === undefined ? {} : { body: JSON.stringify(data) }),
}).then(getResponseData);

export const getUserInfo = () => request('/users/me');
export const getCardList = () => request('/cards');
export const setUserInfo = ({ name, about }) => request('/users/me', 'PATCH', { name, about });
export const setUserAvatar = ({ avatar }) => request('/users/me/avatar', 'PATCH', { avatar });
export const addCard = ({ name, link }) => request('/cards', 'POST', { name, link });
export const deleteCard = (cardId) => request(`/cards/${cardId}`, 'DELETE');
export const changeLike = (cardId, isLiked) => request(`/cards/likes/${cardId}`, isLiked ? 'DELETE' : 'PUT');