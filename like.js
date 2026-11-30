/* этот скрипт использует такие имена классов:
✦ like-icon — для svg-иконки анимированного сердца
✦ card__like-button — для кнопки Like рядом с иконкой
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ card__icon-button — для кнопки, оборачивающей иконку
✦ is-liked — для обозначения состояния лайкнутой иконки в виде сердца
✦ button__text — для обозначения текстового элемента внутри кнопки
Если эти классы поменять в HTML, скрипт перестанет работать. Будьте аккуратны.
*/

const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');

iconButtonArray.forEach((iconButton, index) => {
  iconButton.onclick = () =>
    toggleIsLiked(likeHeartArray[index], likeButtonArray[index]);
});

likeButtonArray.forEach((button, index) => {
  button.onclick = () => toggleIsLiked(likeHeartArray[index], button);
});

function toggleIsLiked(heart, button) {
  heart.classList.toggle('is-liked');
  setButtonText(heart, button);
}

function setButtonText(heart, button) {
  if ([...heart.classList].includes('is-liked')) {
    setTimeout(
      () => (button.querySelector('.button__text').textContent = 'Unlike'),
      500
    );
  } else {
    setTimeout(
      () => (button.querySelector('.button__text').textContent = 'Like'),
      500
    );
  }
}

const dialog = document.querySelector('#save-dialog');
document.querySelector('#open-dialog').addEventListener('click', () => dialog.showModal());
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());

const cards = document.querySelector('.cards');
const topics = ['Лейаут', 'Адаптивность', 'Доступность', 'Анимации', 'Декорирование', 'Финальный шаг'];
const filters = ['filter-soft', 'filter-dark', 'filter-dream', 'filter-pop', 'filter-gray', 'filter-mix'];
topics.forEach((topic, index) => {
  const card = cards.lastElementChild.cloneNode(true);
  card.querySelector('.card__title').textContent = topic;
  card.querySelector('.card__label').textContent = ['поиск', 'уверенность', 'внимание', 'движение', 'детали', 'итог'][index];
  const image = card.querySelector('.card__image');
  image.className = `card__image ${filters[index]}`;
  image.alt = `Иллюстрация: ${topic}`;
  card.querySelector('.card__text').textContent = `Этот этап помог мне увереннее работать с темой «${topic}» и видеть результат своих решений.`;
  const iconButton = card.querySelector('.card__icon-button');
  const heart = card.querySelector('.like-icon');
  const likeButton = card.querySelector('.card__like-button');
  iconButton.onclick = () => toggleIsLiked(heart, likeButton);
  likeButton.onclick = () => toggleIsLiked(heart, likeButton);
  cards.append(card);
});
