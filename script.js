// Close banner button
const bannerClose = document.querySelector('.banner-close');
const topBanner = document.querySelector('.top-banner');

if (bannerClose) {
    bannerClose.addEventListener('click', () => {
        topBanner.style.display = 'none';
    });
}

// Hamburger menu toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Slider indicators functionality
const indicators = document.querySelectorAll('.indicator');

indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        indicators.forEach(ind => ind.classList.remove('active'));
        indicator.classList.add('active');
    });
});

// Smooth scroll for navigation links
const navItems = document.querySelectorAll('.nav-links a');

navItems.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Stat button click handlers
const statButtons = document.querySelectorAll('.stat-button');

statButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const buttonText = button.textContent.trim();
        console.log(`Navigating to: ${buttonText}`);
        // Add your navigation logic here
    });
});

// Previous Winner section button actions
const entriesBtn = document.getElementById('entriesBtn');
const winnersBtn = document.getElementById('winnersBtn');

if (entriesBtn) {
  entriesBtn.addEventListener('click', () => {
    alert('Showing your entries for the current draw.');
  });
}

if (winnersBtn) {
  winnersBtn.addEventListener('click', () => {
    alert('Showing list of all previous winners.');
  });
}

// Circular rotating text in the hero section
const text = "SAVE • SUPPORT • WIN • ";
const container = document.getElementById("text");

text.split("").forEach((char, i) => {
  const span = document.createElement("span");
  span.innerText = char;
  span.style.transform = `rotate(${i * 10}deg)`;
  container.appendChild(span);  
});

// Upcoming giveaway slider content
const featuredItems = [
  {
    title: "MacBook Air",
    worth: "$1023",
    date: "1st June 2023",
    entries: "11 Entries",
    image: "laptop.png"
  },
 
];

function updateFeaturedSlider() {
  const item = featuredItems[currentSlide];
  if (!item) return;

  featuredTitle.textContent = item.title;
  featuredWorth.textContent = item.worth;
  featuredDate.textContent = item.date;
  featuredEntries.textContent = item.entries;
  featuredImage.src = item.image;
}

const prevSlide = document.getElementById('prevSlide');
const nextSlide = document.getElementById('nextSlide');

if (prevSlide) {
  prevSlide.addEventListener('click', () => {
    currentSlide = (currentSlide - 1 + featuredItems.length) % featuredItems.length;
    updateFeaturedSlider();
  });
}

if (nextSlide) {
  nextSlide.addEventListener('click', () => {
    currentSlide = (currentSlide + 1) % featuredItems.length;
    updateFeaturedSlider();
  });
}



const placeholders = document.querySelectorAll('.giveaway-card.placeholder');
placeholders.forEach(card => {
  card.addEventListener('click', () => {
    if (card.getAttribute('data-revealed') === 'true') return;

    const product = card.dataset.product || 'Mystery Item';
    const worth = card.dataset.worth || '$??';
    const date = card.dataset.date || 'TBA';
    const entries = card.dataset.entries || '0 Entries';

    card.classList.remove('placeholder');
    card.setAttribute('data-revealed', 'true');
    card.querySelector('.month-pill').textContent = date;
    card.querySelector('h3').textContent = product;
    card.querySelector('p').textContent = worth;

    const revealButton = document.createElement('button');
    revealButton.className = 'secondary-btn quick-view';
    revealButton.textContent = 'Quick View';
    revealButton.addEventListener('click', (e) => {
      e.stopPropagation();
      alert(`${product}\nWorth: ${worth}\nEntries: ${entries}`);
    });

    card.appendChild(revealButton);
  });
});

const quickViewButtons = document.querySelectorAll('.quick-view');
quickViewButtons.forEach(btn => {
  btn.addEventListener('click', (event) => {
    event.stopPropagation();
    const card = btn.closest('.giveaway-card');
    if (!card) return;
    const product = card.dataset.product || card.querySelector('h3').textContent;
    const worth = card.dataset.worth || card.querySelector('p').textContent;

    alert(`${product}\nWorth: ${worth}`);
  });
});

// Hide cards beyond first 4 by default
const cardsGrid = document.getElementById('cardsGrid');
if (cardsGrid) {
  const cardElements = Array.from(cardsGrid.querySelectorAll('.card'));
  cardElements.forEach((el, idx) => {
    if (idx >= 4) el.classList.add('hidden');
  });
}

const showMoreBtn = document.getElementById('showMoreBtn');
if (showMoreBtn) {
  let expanded = false;

  showMoreBtn.addEventListener('click', () => {
    const cards = Array.from(cardsGrid.querySelectorAll('.card'));
    const hiddenCards = cards.slice(4);

    if (!expanded) {
      hiddenCards.forEach(card => card.classList.remove('hidden'));
      showMoreBtn.textContent = 'Show Less';
      expanded = true;
    } else {
      hiddenCards.forEach(card => card.classList.add('hidden'));
      showMoreBtn.textContent = 'Show More';
      expanded = false;
    }
  });
}

// Flip card content on click (toggle back and forth)
const flipCards = document.querySelectorAll('.card, .giveaway-card');

function makeGiveawayContent(product, worth, date, image) {
  return `
    <div class="giveaway-content">
      <div class="month-pill">${date}</div>
      <div class="card-image iphone"><img src="${image}" alt="${product}"></div>
      <div class="text1"><h3>${product}</h3></div>
      <p>${worth}</p>
      <button class="secondary-btn quick-view">Quick View</button>
    </div>
  `;
}

flipCards.forEach(card => {
  const originalHTML = card.innerHTML;
  let isFlipped = card.classList.contains('flipped');

  card.addEventListener('click', (event) => {
    if (event.target.classList.contains('quick-view')) return; // allow quick view button click action only

    if (!isFlipped) {
      const product = card.dataset.product || 'iPhone 14 Pro (RRP $1900)';
      const worth = card.dataset.worth || '';
      
      const date = card.dataset.date || 'Jul 2023';
      const image = card.dataset.image || 'iphone-14-pro.png';

      card.classList.add('flipped');
      card.innerHTML = makeGiveawayContent(product, worth, date, image);

      const quickBtn = card.querySelector('.quick-view');
      if (quickBtn) {
        quickBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          alert(`${product}\nWorth: ${worth}`);
        });
      }
      isFlipped = true;
    } else {
      card.classList.remove('flipped');
      card.innerHTML = originalHTML;
      isFlipped = false;
    }
  });
});

// Show floating cat only when hovering head section
const floatingCat = document.querySelector('.floating-cat');
const previousWinnerSection = document.getElementById('previousWinnerSection');

if (floatingCat && previousWinnerSection) {
  previousWinnerSection.addEventListener('mouseenter', () => {
    floatingCat.classList.add('visible');
  });

  previousWinnerSection.addEventListener('mouseleave', () => {
    floatingCat.classList.remove('visible');
  });
}

