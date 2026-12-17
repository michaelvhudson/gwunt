const drawButton = document.querySelector('#draw-button');
const statusText = document.querySelector('#deck-status');
const stageMessage = document.querySelector('#stage-message');
const placeholder = document.querySelector('#card-placeholder');
const cardImage = document.querySelector('#drawn-card-image');
const emptyState = document.querySelector('#empty-state');
const result = document.querySelector('#result');
const title = document.querySelector('#card-title');
const classification = document.querySelector('#card-classification');
const interpretation = document.querySelector('#card-interpretation');
const reflection = document.querySelector('#card-reflection');

let cards = [];
let drawPile = [];
let currentCard = null;

function shuffle(items) {
  const deck = [...items];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function remainingLabel() {
  const remaining = drawPile.length;
  statusText.textContent = remaining === 0
    ? 'No gwunt has been unturne · draw yerself another to reshuffle'
    : `${remaining} ${remaining === 1 ? 'card' : 'cards'} whispers remaining`;
}

function renderCard(card) {
  currentCard = card;
  cardImage.src = card.file;
  cardImage.alt = `${card.name} tarot card illustration`;
  cardImage.hidden = false;
  placeholder.hidden = true;
  emptyState.hidden = true;
  result.hidden = false;
  classification.textContent = card.suit ? `Minor Arcana · ${card.suit}` : `Major Arcana · ${card.rank}`;
  title.textContent = card.name;
  interpretation.textContent = card.interpretation;
  reflection.textContent = card.reflection;
  stageMessage.textContent = 'The current voice whispering in my ear.';
  drawButton.querySelector('span:first-child').textContent = drawPile.length === 0 ? 'Rebirth yourself and begin again' : 'Indulge another';
  remainingLabel();
}

drawButton.addEventListener('click', () => {
  if (!cards.length) return;
  if (!drawPile.length) drawPile = shuffle(cards);
  const card = drawPile.pop();
  renderCard(card);
});

fetch('./cards.json')
  .then(response => {
    if (!response.ok) throw new Error('Could not load the card list.');
    return response.json();
  })
  .then(data => {
    if (!Array.isArray(data) || data.length !== 78) throw new Error('The deck needs 78 cards.');
    cards = data;
    drawPile = shuffle(cards);
    drawButton.disabled = false;
    statusText.textContent = '78 whispers in perfect order · the heart of gwunt cards make no mistakes';
  })
  .catch(() => {
    drawButton.disabled = true;
    statusText.textContent = 'The deck could not load. Make sure the site files are served together.';
    stageMessage.textContent = 'Reload after the deck files are in place.';
  });
