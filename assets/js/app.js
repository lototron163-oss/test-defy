const overlay = document.getElementById('chatOverlay');
const openButtons = document.querySelectorAll('[data-open-chat]');
const closeButtons = document.querySelectorAll('[data-close-chat]');
const searchInput = document.getElementById('categorySearch');
const cards = Array.from(document.querySelectorAll('.catalog-card'));
const revealItems = document.querySelectorAll('.reveal');
const difyFrame = document.getElementById('difyFrame');
const chatErrorMessage = document.getElementById('chatErrorMessage');
let frameLoaded = false;
let frameTimeoutId;

const openChat = () => {
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
};

const closeChat = () => {
  overlay.hidden = true;
  document.body.style.overflow = '';
};

const showChatFallback = () => {
  if (!chatErrorMessage || frameLoaded) return;
  chatErrorMessage.classList.remove('is-hidden');
};

openButtons.forEach((button) => {
  button.addEventListener('click', openChat);
});

closeButtons.forEach((button) => {
  button.addEventListener('click', closeChat);
});

overlay.addEventListener('click', (event) => {
  if (event.target === overlay) closeChat();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !overlay.hidden) closeChat();
});

if (difyFrame) {
  frameTimeoutId = window.setTimeout(showChatFallback, 8000);

  difyFrame.addEventListener('load', () => {
    frameLoaded = true;
    window.clearTimeout(frameTimeoutId);
  });

  difyFrame.addEventListener('error', () => {
    window.clearTimeout(frameTimeoutId);
    showChatFallback();
  });
}

searchInput.addEventListener('input', (event) => {
  const query = event.target.value.trim().toLowerCase();
  cards.forEach((card) => {
    const title = (card.dataset.title || '').toLowerCase();
    const match = !query || title.includes(query);
    card.classList.toggle('is-hidden', !match);
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => observer.observe(item));
