/* ══════════════════════════════════════ 
   IMKON — main.js
   ══════════════════════════════════════ */

'use strict';

/* ─── 1. Sticky header shadow ─── */
const header = document.getElementById('header');
const onScroll = () => {
  if (window.scrollY > 10) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
};
window.addEventListener('scroll', onScroll, { passive: true });

/* ─── 2. Active nav link on scroll ─── */
const navLinks  = document.querySelectorAll('.nav__link');
const sections  = ['hero','categories','products','promos','about','contact'];

const highlightNav = () => {
  let current = '';
  sections.forEach(id => {
    const sec = document.getElementById(id);
    if (sec && window.scrollY >= sec.offsetTop - 120) current = id;
  });
  navLinks.forEach(link => {
    const href = link.getAttribute('href').replace('#','');
    link.classList.toggle('active', href === current);
  });
};
window.addEventListener('scroll', highlightNav, { passive: true });

/* ─── 3. Burger / mobile nav ─── */
const burger = document.getElementById('burger');
const nav    = document.getElementById('nav');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

// Close on link click
nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    burger.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ─── 4. Product filter + Show More ─── */
const filterBtns   = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.prod-card');
const showMoreWrap = document.getElementById('showMoreWrap');
const showMoreBtn  = document.getElementById('showMoreBtn');
let currentFilter  = 'all';
let allVisible     = false;

function applyFilter(filter) {
  currentFilter = filter;
  allVisible = false;

  // Update active button
  filterBtns.forEach(b => b.classList.remove('active'));
  document.querySelector(`.filter-btn[data-filter="${filter}"]`)?.classList.add('active');

  // Get matching cards
  const matching = Array.from(productCards).filter(card =>
    filter === 'all' || card.dataset.cat === filter
  );
  const nonMatching = Array.from(productCards).filter(card =>
    filter !== 'all' && card.dataset.cat !== filter
  );

  // Hide non-matching
  nonMatching.forEach(card => {
    card.style.display = 'none';
  });

  // Show first 6 matching, hide rest
  matching.forEach((card, i) => {
    if (i < 6) {
      card.style.display = '';
      card.style.animation = 'none';
      void card.offsetWidth;
      card.style.animation = 'cardAppear .35s ease forwards';
    } else {
      card.style.display = 'none';
    }
  });

  // Show/hide "Ko'proq" button
  if (matching.length > 6) {
    showMoreWrap.style.display = 'block';
    showMoreBtn.textContent = "Ko'proq ko'rish ↓";
  } else {
    showMoreWrap.style.display = 'none';
  }
}

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
});

// Show more / collapse
showMoreBtn?.addEventListener('click', () => {
  const matching = Array.from(productCards).filter(card =>
    currentFilter === 'all' || card.dataset.cat === currentFilter
  );

  if (!allVisible) {
    allVisible = true;
    matching.forEach(card => {
      card.style.display = '';
      card.style.animation = 'none';
      void card.offsetWidth;
      card.style.animation = 'cardAppear .35s ease forwards';
    });
    showMoreBtn.textContent = "Kamroq ko'rsatish ↑";
  } else {
    allVisible = false;
    matching.forEach((card, i) => {
      card.style.display = i < 6 ? '' : 'none';
    });
    showMoreBtn.textContent = "Ko'proq ko'rish ↓";
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  }
});

// Initial state: show first 6
applyFilter('all');

/* ─── 5. Search functionality ─── */
const searchInput   = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

const allProducts = [
  { name: 'Samsung RT47CG6442S9WT', cat: 'Muzlatkich', price: "9 712 000 so'm" },
  { name: 'Shivaki 430NODD C/D', cat: 'Muzlatkich', price: "6 022 000 so'm" },
  { name: 'Artel 2k HD 395 FWEN', cat: 'Muzlatkich', price: "5 309 000 so'm" },
  { name: 'Avalon WM-8010 W', cat: 'Kir mashinasi', price: "5 967 000 so'm" },
  { name: 'Avalon WM6040 S Flat', cat: 'Kir mashinasi', price: "3 927 000 so'm" },
  { name: 'Samsung WW80AG6S24AWLD', cat: 'Kir mashinasi', price: "6 251 000 so'm" },
  { name: 'Artel 32 UA 3200H', cat: 'Televizor', price: "1 555 000 so'm" },
  { name: 'Shivaki S32NHCH900', cat: 'Televizor', price: "1 625 000 so'm" },
  { name: 'Avalon B50 MQA 800', cat: 'Televizor', price: "4 163 000 so'm" },
  { name: 'Samsung UE50AU7500UXCE', cat: 'Televizor', price: "4 575 000 so'm" },
  { name: 'Artel 12 HDM Grand', cat: 'Konditsioner', price: "4 552 000 so'm" },
  { name: 'Avalon 09 HR NEW', cat: 'Konditsioner', price: "5 378 000 so'm" },
  { name: 'Shivaki BW 09 BE SENDO', cat: 'Konditsioner', price: "4 145 000 so'm" },
  { name: 'Shivaki Sensei SHVSIJ2AW09BE', cat: 'Konditsioner', price: "3 893 000 so'm" },
  { name: 'Samsung Galaxy A56 5G', cat: 'Smartfon', price: "5 122 000 so'm" },
  { name: 'Honor X9D 5G', cat: 'Smartfon', price: "4 905 000 so'm" },
  { name: 'MI Redmi 15', cat: 'Smartfon', price: "2 401 000 so'm" },
  { name: 'Shivaki 6401-G GP', cat: 'Oshxona', price: "2 645 000 so'm" },
  { name: 'Artel Simfoniya 02-G', cat: 'Oshxona', price: "4 319 000 so'm" },
  { name: 'Artel Apetito 01-G', cat: 'Oshxona', price: "2 836 000 so'm" },
  { name: 'Vesta AK-Lite OQ G/K', cat: 'Oshxona', price: "1 857 000 so'm" },
];

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();

  if (!query) {
    searchResults.classList.remove('visible');
    searchResults.innerHTML = '';
    return;
  }

  const matches = allProducts.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.cat.toLowerCase().includes(query)
  );

  if (matches.length === 0) {
    searchResults.innerHTML = '<div class="search-result-item">Mahsulot topilmadi</div>';
  } else {
    searchResults.innerHTML = matches.map(p => `
      <div class="search-result-item" data-name="${p.name}">
        <strong>${p.name}</strong> · <span style="color:#64748b;font-size:.82rem">${p.cat}</span>
        <span style="float:right;font-weight:700;color:#ff6b00">${p.price}</span>
      </div>
    `).join('');
  }
  searchResults.classList.add('visible');
});

// Click result → go to products section
searchResults.addEventListener('click', e => {
  const item = e.target.closest('.search-result-item');
  if (!item) return;
  searchResults.classList.remove('visible');
  searchInput.value = item.dataset.name || '';
  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
});

// Close on outside click
document.addEventListener('click', e => {
  if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
    searchResults.classList.remove('visible');
  }
});

/* ─── 6. Scroll reveal ─── */
const revealEls = document.querySelectorAll(
  '.cat-card, .prod-card, .promo-card, .contact-card, .about__feat, .about__num'
);

// Add reveal class
revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 6) * 0.08}s`;
});

// Also add to section heads and big content blocks
document.querySelectorAll('.section-head, .hero__content, .about__content').forEach(el => {
  el.classList.add('reveal');
});
document.querySelectorAll('.about__visual').forEach(el => el.classList.add('reveal-left'));

const io = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => io.observe(el));

/* ─── 7. Card appear keyframe (injected) ─── */
const style = document.createElement('style');
style.textContent = `
  @keyframes cardAppear {
    from { opacity:0; transform:translateY(20px) scale(.97); }
    to   { opacity:1; transform:translateY(0)    scale(1);   }
  }
`;
document.head.appendChild(style);

/* ─── 8. Smooth scroll for anchor links ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ─── 9. Category card click → scroll to products & filter ─── */
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    const cat = card.dataset.cat;
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      const btn = [...filterBtns].find(b => b.dataset.filter === cat);
      if (btn) btn.click();
    }, 600);
  });
});

/* ─── 10. Hero button ripple ─── */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      position:absolute; border-radius:50%; width:${size}px; height:${size}px;
      left:${e.clientX - rect.left - size/2}px; top:${e.clientY - rect.top - size/2}px;
      background:rgba(255,255,255,.25); transform:scale(0); pointer-events:none;
      animation:ripple .5s ease-out forwards;
    `;
    if (getComputedStyle(btn).position === 'static') btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

const rippleKf = document.createElement('style');
rippleKf.textContent = `@keyframes ripple { to { transform:scale(2.5); opacity:0; } }`;
document.head.appendChild(rippleKf);

console.log('%cImkon — Maishiy Texnika Do\'koni 🏪', 'font-size:14px;font-weight:bold;color:#ff6b00;');
