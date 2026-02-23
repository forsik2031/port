// App JS: hero slider (setTimeout), brand auto-scroll, countdown timer, product filler

document.addEventListener('DOMContentLoaded', () => {
  // --- Data ---
  const heroImages = [
    './images/hero1.png',
    './images/hero2.png',
    './images/hero3.png'
  ];

  const products = [
    { type: 'Featured', title: 'Nairo Series®', img: './images/card1.png' },
    { type: 'New', title: 'Kensho Series®', img: './images/card2.png' },
    { type: 'Handmade', title: 'Atarashi Series®', img: './images/card3.png' }
  ];

  const heroImg = document.querySelector('.hero-image img');
  let heroIndex = 0;
  function showNextHero() {
    heroIndex = (heroIndex + 1) % heroImages.length;
    if (heroImg) heroImg.src = heroImages[heroIndex];
    setTimeout(showNextHero, 5000);
  }
  setTimeout(showNextHero, 5000);

  const leftArrow = document.querySelector('.circle-arrow.left');
  const rightArrow = document.querySelector('.circle-arrow.right');
  if (leftArrow) leftArrow.addEventListener('click', () => {
    heroIndex = (heroIndex - 1 + heroImages.length) % heroImages.length;
    heroImg.src = heroImages[heroIndex];
  });
  if (rightArrow) rightArrow.addEventListener('click', () => {
    heroIndex = (heroIndex + 1) % heroImages.length;
    heroImg.src = heroImages[heroIndex];
  });

  const brandContainer = document.querySelector('.brand-logos');
  if (brandContainer) {
    let scrollPos = 0;
    const maxScroll = brandContainer.scrollWidth - brandContainer.clientWidth;
    setInterval(() => {
      scrollPos += 2; 
      if (scrollPos >= maxScroll) scrollPos = 0;
      brandContainer.scrollTo({ left: scrollPos, behavior: 'smooth' });
    }, 80);
  }

  const countdownEl = document.querySelector('.countdown');
  if (countdownEl) {
    const target = Date.now() + 5 * 24 * 60 * 60 * 1000; 
    function updateCountdown() {
      const now = Date.now();
      let diff = Math.max(0, target - now);
      const days = Math.floor(diff / (24*60*60*1000));
      diff -= days * (24*60*60*1000);
      const hours = Math.floor(diff / (60*60*1000));
      diff -= hours * (60*60*1000);
      const minutes = Math.floor(diff / (60*1000));
      diff -= minutes * (60*1000);
      const seconds = Math.floor(diff / 1000);
      countdownEl.textContent = `${String(days).padStart(2,'0')}d : ${String(hours).padStart(2,'0')}h : ${String(minutes).padStart(2,'0')}m : ${String(seconds).padStart(2,'0')}s`;
      if (Date.now() < target) setTimeout(updateCountdown, 1000);
    }
    updateCountdown();
  }

  const cardsContainer = document.querySelector('.cards');
  if (cardsContainer && cardsContainer.children.length === 0) {
    products.forEach(p => {
      const art = document.createElement('article');
      art.className = 'card';
      art.innerHTML = `
        <img src="${p.img}" alt="${p.title}">
        <span class="tag">${p.type}</span>
        <h3>${p.title}</h3>
      `;
      cardsContainer.appendChild(art);
    });
  }
});

