/* ============================================
   PRODUCT DATA — real Unsplash photos
   ============================================ */
const products = [
  /* ===== PSI ===== */
  {
    id: 1,
    name: "Monge hrana za pse 3kg",
    meta: "Premium suva hrana",
    category: "psi",
    price: 2800,
    image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=600&h=600&fit=crop&q=80",
    fallback: "https://placedog.net/600/600?id=11",
    badge: "Psi",
    badgeColor: "#2e7d32",
    description: "Premium suva hrana za odrasle pse svih rasa. Bogata visokokvalitetnim proteinima i esencijalnim mastima, bez veštačkih boja i konzervansa. Idealna za svakodnevnu ishranu Vašeg psa."
  },
  {
    id: 2,
    name: "Jakna za pse vel. M",
    meta: "Zimska kolekcija",
    category: "psi",
    price: 1500,
    image: "https://images.unsplash.com/photo-1612536057832-2ff7ead58194?w=600&h=600&fit=crop&q=80",
    fallback: "https://placedog.net/600/600?id=12",
    badge: "Psi",
    badgeColor: "#2e7d32",
    description: "Topla i udobna zimska jakna za pse veličine M. Vodonepropusna tkanina sa refleksnim trakama za sigurnost u mraku. Laka za pranje, odlična zaštita za hladne zimske dane."
  },
  {
    id: 3,
    name: "Povodac s udobnom drškom",
    meta: "Ergonomski dizajn",
    category: "psi",
    price: 890,
    image: "https://images.unsplash.com/photo-1601758174039-9e2d7e1e0f8f?w=600&h=600&fit=crop&q=80",
    fallback: "https://placedog.net/600/600?id=13",
    badge: "Psi",
    badgeColor: "#2e7d32",
    description: "Ergonomska drška sa gel podstavom za maksimalnu udobnost pri šetnji. Dužina 1.5m, čvrsta karabiner kopča, pogodan za pse svih veličina. Dostupan u više boja."
  },
  {
    id: 4,
    name: "Dentalna igračka za pse",
    meta: "Žvakaća guma za zube",
    category: "psi",
    price: 650,
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&h=600&fit=crop&q=80",
    fallback: "https://placedog.net/600/600?id=14",
    badge: "Psi",
    badgeColor: "#2e7d32",
    description: "Gumena dentalna igračka za svakodnevno čišćenje zuba i masažu desni. Izrađena od netoksičnog materijala, izdržljiva i bezopasna. Odlična za pse koji vole da žvaću."
  },

  /* ===== MAČKE ===== */
  {
    id: 5,
    name: "Natural Trainer hrana 1.5kg",
    meta: "Grain-free za odrasle mačke",
    category: "macke",
    price: 1900,
    image: "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=600&h=600&fit=crop&q=80",
    fallback: "https://placekitten.com/600/600",
    badge: "Mačke",
    badgeColor: "#ef6c00",
    description: "Grain-free hrana za odrasle mačke bogata piletinom i ribom. Poboljšava sjaj i mekoću dlake, podržava zdravlje bubrega i mokraćnih puteva. Bez žitarica i veštačkih aditiva."
  },
  {
    id: 6,
    name: "Grebalica za mačke",
    meta: "Sisal · 80cm",
    category: "macke",
    price: 2200,
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&h=600&fit=crop&q=80",
    fallback: "https://placekitten.com/601/601",
    badge: "Mačke",
    badgeColor: "#ef6c00",
    description: "Stabilna grebalica od prirodnog sisala, visina 80cm. Uključuje platformu za odmor i igračku na opruzi. Štiti Vaš nameštaj od kandžanja i pruža mačkama omiljenu aktivnost."
  },
  {
    id: 7,
    name: "Loptica s perjem",
    meta: "Interaktivna igračka",
    category: "macke",
    price: 450,
    image: "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?w=600&h=600&fit=crop&q=80",
    fallback: "https://placekitten.com/602/602",
    badge: "Mačke",
    badgeColor: "#ef6c00",
    description: "Interaktivna igračka loptica s kolornim perjem koja stimuliše urođeni lovački instinkt. Živopisnih boja, bezopasna za mačke svih uzrasta. Dugo zadržava pažnju i podstiče aktivnost."
  },
  {
    id: 8,
    name: "Posuda za hranu keramika",
    meta: "Keramika · 400ml",
    category: "macke",
    price: 750,
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=600&fit=crop&q=80",
    fallback: "https://placekitten.com/603/603",
    badge: "Mačke",
    badgeColor: "#ef6c00",
    description: "Elegantna keramička posuda za hranu i vodu, kapaciteta 400ml. Lako se pere u mašini za sudove, gumena podloga sprečava klizanje. Dostupna u više boja i dezena."
  },

  /* ===== PTICE ===== */
  {
    id: 9,
    name: "Libra hrana za kanarince 1kg",
    meta: "Premium semenska mešavina",
    category: "ptice",
    price: 680,
    image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&h=600&fit=crop&q=80",
    fallback: "https://images.unsplash.com/photo-1551845728-6820a30c64a7?w=600&h=600&fit=crop&q=80",
    badge: "Ptice",
    badgeColor: "#1b5e20",
    description: "Pažljivo odabrana mešavina semena visoke nutritivne vrednosti za kanarince. Bogata vitaminima A, D, E i mineralima. Podržava zdravo perje i podstiče pevanje kod muških kanarinaca."
  },
  {
    id: 10,
    name: "Kavez za ptice mali",
    meta: "Metal · 50×30×40cm",
    category: "ptice",
    price: 3500,
    image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=600&h=600&fit=crop&q=80",
    fallback: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=600&h=600&fit=crop&q=80",
    badge: "Ptice",
    badgeColor: "#1b5e20",
    description: "Prostrani metalni kavez dimenzija 50×30×40cm sa dve daščice, hranilicom i pojilom. Pokretna ladica za lako čišćenje. Pogodan za kanarince, tigrice i manje papagaje."
  },
  {
    id: 11,
    name: "Mineral kamen za ptice",
    meta: "Prirodni kalcijum",
    category: "ptice",
    price: 250,
    image: "https://images.unsplash.com/photo-1518562180175-34a163b1a9a6?w=600&h=600&fit=crop&q=80",
    fallback: "https://images.unsplash.com/photo-1610631066894-62452ccb927c?w=600&h=600&fit=crop&q=80",
    badge: "Ptice",
    badgeColor: "#1b5e20",
    description: "Prirodni mineral kamen bogat kalcijumom, fosforom i magnezijumom. Pomaže u brušenju kljuna i osigurava unos neophodnih minerala. Lako se kači u kavez, traje nekoliko meseci."
  },
  {
    id: 12,
    name: "Njihaljka za kavez",
    meta: "Drvo · sisal konopac",
    category: "ptice",
    price: 320,
    image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=600&h=600&fit=crop&q=80",
    fallback: "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=600&h=600&fit=crop&q=80",
    badge: "Ptice",
    badgeColor: "#1b5e20",
    description: "Drvena njihaljka za kavez sa konopcem od prirodnog sisala. Stimuliše aktivnost, igru i ravnotežu ptice. Lako se pričvršćuje. Pogodna za papagaje, kanarince i tigrice."
  },

  /* ===== GLODARI ===== */
  {
    id: 13,
    name: "Hrana za hrčke 500g",
    meta: "Žitarice · semenke · povrće",
    category: "glodari",
    price: 490,
    image: "https://images.unsplash.com/photo-1591382386627-349b692688ff?w=600&h=600&fit=crop&q=80",
    fallback: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=600&h=600&fit=crop&q=80",
    badge: "Glodari",
    badgeColor: "#bf6b00",
    description: "Uravnotežena mešavina semena, sušenog povrća i žitarica idealna za hrčke. Bez veštačkih boja, aroma i konzervansa. Osigurava sve nutritivne potrebe za zdravog i aktivnog hrčka."
  },
  {
    id: 14,
    name: "Točak za hrčka",
    meta: "Tihi pogon · 21cm",
    category: "glodari",
    price: 780,
    image: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=600&h=600&fit=crop&q=80",
    fallback: "https://images.unsplash.com/photo-1591382386627-349b692688ff?w=600&h=600&fit=crop&q=80",
    badge: "Glodari",
    badgeColor: "#bf6b00",
    description: "Tih plastični točak prečnika 21cm za hrčke i manje glodare. Anti-klizna površina štiti šapice, a ležaj je gotovo potpuno tih — idealan za noćnu upotrebu. Lako se čisti."
  },
  {
    id: 15,
    name: "Kavez za zečeve",
    meta: "Dva sprata · 100×50×50cm",
    category: "glodari",
    price: 4200,
    image: "https://images.unsplash.com/photo-1535241749838-299277b6305f?w=600&h=600&fit=crop&q=80",
    fallback: "https://images.unsplash.com/photo-1591561582301-7ce6587cc286?w=600&h=600&fit=crop&q=80",
    badge: "Glodari",
    badgeColor: "#bf6b00",
    description: "Prostrani kavez za zečeve dimenzija 100×50×50cm sa duplim spratom i odvojivom rampicom. Komplet sa hranilicom i pojilom. Čvrsta metalna konstrukcija, lako se sklapa i čisti."
  },
  {
    id: 16,
    name: "Stelja za glodare 5L",
    meta: "Smrekova vlakna",
    category: "glodari",
    price: 650,
    image: "https://images.unsplash.com/photo-1591561582301-7ce6587cc286?w=600&h=600&fit=crop&q=80",
    fallback: "https://images.unsplash.com/photo-1535241749838-299277b6305f?w=600&h=600&fit=crop&q=80",
    badge: "Glodari",
    badgeColor: "#bf6b00",
    description: "Prirodna drvena stelja od smrekovih vlakana, zapremina 5 litara. Odlično upija vlagu i efikasno neutrališe neprijatne mirise. Preporučuje se za hrčke, zečeve, zamorce i miševe."
  }
];

/* ============================================
   FORMAT PRICE  (Serbian style: 2.800 RSD)
   ============================================ */
function formatPrice(price) {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' RSD';
}

/* ============================================
   RENDER PRODUCTS
   ============================================ */
function renderProducts(filter) {
  const grid = document.getElementById('products-grid');

  grid.classList.add('fading');

  setTimeout(() => {
    grid.innerHTML = '';

    const list = filter === 'all'
      ? products
      : products.filter(p => p.category === filter);

    if (list.length === 0) {
      grid.innerHTML = '<p class="no-products">Nema proizvoda u ovoj kategoriji.</p>';
    } else {
      list.forEach((p, i) => {
        const card = document.createElement('article');
        card.className = 'product-card reveal';
        card.dataset.category = p.category;
        card.dataset.id = p.id;
        card.style.transitionDelay = `${i * 0.05}s`;

        card.innerHTML = `
          <div class="product-img-wrap">
            <img
              src="${p.image}"
              alt="${p.name}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${p.fallback}'"
            />
            <span class="product-badge" style="background:${p.badgeColor}">${p.badge}</span>
            <button class="product-favorite" type="button" aria-label="Sačuvaj kao favorit" data-fav="${p.id}">♥</button>
          </div>
          <div class="product-body">
            <p class="product-name">${p.name}</p>
            <p class="product-meta">${p.meta || ''}</p>
            <div class="product-footer">
              <span class="product-price">${formatPrice(p.price)}</span>
              <button class="product-btn" type="button" data-id="${p.id}">Više info</button>
            </div>
          </div>
        `;

        grid.appendChild(card);
      });

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          grid.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
        });
      });
    }

    grid.classList.remove('fading');

    /* Modal trigger — whole card OR button opens modal */
    grid.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', e => {
        if (e.target.closest('.product-favorite')) return;
        openModal(+card.dataset.id);
      });
    });

    /* Favorite toggle */
    grid.querySelectorAll('.product-favorite').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        btn.classList.toggle('active');
      });
    });

  }, 200);
}

/* ============================================
   FILTER LOGIC
   ============================================ */
function setFilter(filter) {
  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === filter);
  });
  renderProducts(filter);
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

/* Category cards & footer category links → filter + scroll */
document.querySelectorAll('[data-cat-filter]').forEach(el => {
  el.addEventListener('click', e => {
    const filter = el.dataset.catFilter;
    setFilter(filter);
    /* Smooth scroll handled by anchor href; allow it */
  });
});

/* ============================================
   MODAL
   ============================================ */
function openModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  const img = document.getElementById('modal-image-el');
  img.src = p.image;
  img.alt = p.name;
  img.onerror = function() { img.onerror = null; img.src = p.fallback; };

  document.getElementById('modal-title-el').textContent = p.name;
  document.getElementById('modal-desc-el').textContent  = p.description;
  document.getElementById('modal-price-el').textContent = formatPrice(p.price);

  const badge = document.getElementById('modal-badge-el');
  badge.textContent = p.badge;
  badge.style.background = p.badgeColor;

  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close').focus();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* ============================================
   HAMBURGER MENU
   ============================================ */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const open = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

/* ============================================
   SMOOTH SCROLL (offset for fixed navbar)
   ============================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const id = anchor.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = document.getElementById('navbar').offsetHeight + 16;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth'
    });
  });
});

/* ============================================
   NAVBAR SCROLL EFFECT
   ============================================ */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 16);
}, { passive: true });

/* ============================================
   REVEAL ON SCROLL
   ============================================ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  '.section-header, .cat-card, .trust-item, .about-media, .about-text, .visit-cta-text, .footer-brand, .footer-col'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

/* ============================================
   INIT
   ============================================ */
renderProducts('all');
