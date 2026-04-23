const typedTitle = document.getElementById('typedTitle');
const trendGrid = document.getElementById('trendGrid');
const feedStatus = document.getElementById('feedStatus');
const filterButtons = document.querySelectorAll('.filter-btn');
const exploreBtn = document.getElementById('exploreBtn');
const nextTipBtn = document.getElementById('nextTipBtn');
const spotlightText = document.getElementById('spotlightText');
const commentForm = document.getElementById('commentForm');
const nameInput = document.getElementById('nameInput');
const commentInput = document.getElementById('commentInput');
const commentList = document.getElementById('commentList');
const navLinks = document.getElementById('navLinks');
const menuToggle = document.getElementById('menuToggle');

const titleText = 'Fashion Styles and Trends';
let titleIndex = 0;

function typeTitle() {
  if (titleIndex <= titleText.length) {
    typedTitle.textContent = titleText.slice(0, titleIndex);
    titleIndex += 1;
    setTimeout(typeTitle, 80);
  }
}

typeTitle();

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

const tips = [
  'Try one oversized layer over a fitted base for sharp balance.',
  'Keep accessories tonal for a polished editorial look.',
  'Pair vintage denim with sculpted outerwear for contrast.',
  'Choose one pop-color item and keep the rest neutral.'
];

let tipIndex = 0;
nextTipBtn.addEventListener('click', () => {
  tipIndex = (tipIndex + 1) % tips.length;
  spotlightText.textContent = tips[tipIndex];
});

exploreBtn.addEventListener('click', () => {
  document.getElementById('trends').scrollIntoView({ behavior: 'smooth' });
});

const trendPool = [
  { title: 'Urban Utility Layers', desc: 'Relaxed jackets, tech fabrics, and practical pockets for city movement.', category: 'street' },
  { title: 'Neutral Tailoring', desc: 'Streamlined blazers and pleated trousers in cocoa, sand, and stone.', category: 'minimal' },
  { title: 'Retro Knit Energy', desc: 'Pattern-heavy knits paired with classic wide-leg denim.', category: 'vintage' },
  { title: 'Volume and Drama', desc: 'Structured shoulders and sculptural hems inspired by runway shows.', category: 'runway' },
  { title: 'Graphic Sneaker Pairings', desc: 'Chunky soles and high-contrast palettes defining street outfits.', category: 'street' },
  { title: 'Quiet Monochrome', desc: 'Single-tone outfits elevated by texture and accessories.', category: 'minimal' },
  { title: 'Archive Leather Pieces', desc: 'Vintage leather jackets updated with modern silhouettes.', category: 'vintage' },
  { title: 'Liquid Metallic Touches', desc: 'Reflective accents that bring fashion-forward edge.', category: 'runway' }
];

let trendIndex = 0;
let activeFilter = 'all';
let isLoading = false;

function createTrendCard(trend) {
  const card = document.createElement('article');
  card.className = 'trend-card';
  card.dataset.category = trend.category;
  card.innerHTML = `
    <h3>${trend.title}</h3>
    <p>${trend.desc}</p>
    <span>${trend.category[0].toUpperCase() + trend.category.slice(1)}</span>
  `;
  return card;
}

function applyFilter() {
  const cards = trendGrid.querySelectorAll('.trend-card');
  cards.forEach((card) => {
    const visible = activeFilter === 'all' || card.dataset.category === activeFilter;
    card.style.display = visible ? 'block' : 'none';
  });
}

function loadMoreTrends(count = 4) {
  if (isLoading) {
    return;
  }

  isLoading = true;
  feedStatus.textContent = 'Loading more trends...';

  setTimeout(() => {
    for (let i = 0; i < count; i += 1) {
      const trend = trendPool[trendIndex % trendPool.length];
      trendGrid.appendChild(createTrendCard(trend));
      trendIndex += 1;
    }

    applyFilter();
    feedStatus.textContent = 'Scroll down to load more trend cards.';
    isLoading = false;
  }, 300);
}

loadMoreTrends(6);

window.addEventListener('scroll', () => {
  const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 260;
  if (nearBottom) {
    loadMoreTrends(4);
  }
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    activeFilter = button.dataset.filter;
    applyFilter();
  });
});

function renderComments() {
  const comments = JSON.parse(localStorage.getItem('fashion-comments') || '[]');
  commentList.innerHTML = '';

  if (comments.length === 0) {
    commentList.innerHTML = '<p class="feed-status">No comments yet. Be the first to share.</p>';
    return;
  }

  comments
    .slice()
    .reverse()
    .forEach((comment) => {
      const item = document.createElement('article');
      item.className = 'comment-item';
      item.innerHTML = `<h4>${comment.name}</h4><p>${comment.text}</p>`;
      commentList.appendChild(item);
    });
}

commentForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const text = commentInput.value.trim();

  if (!name || !text) {
    return;
  }

  const comments = JSON.parse(localStorage.getItem('fashion-comments') || '[]');
  comments.push({ name, text });
  localStorage.setItem('fashion-comments', JSON.stringify(comments));

  commentForm.reset();
  renderComments();
});

renderComments();
