
const SERVICES_CONFIG = [
  {
    id: "SRV001",
    titre: "Site Web Vitrine",
    icone: "",
    prix_depart: "20 000 FCFA",
    delai_moyen: "3-5 jours",
    description_detaillee: "Un site web professionnel, moderne et entierement responsive. Design sur-mesure, optimisation SEO de base, formulaire de contact integre, hebergement et nom de domaine inclus pour la premiere annee.",
    categorie: "Web"
  },
  {
    id: "SRV002",
    titre: "Application Web",
    icone: "",
    prix_depart: "30 000 - 100 000 FCFA",
    delai_moyen: "7-14 jours",
    description_detaillee: "Developpement d'applications web sur-mesure avec backend robuste, base de donnees, authentification utilisateur, tableau de bord admin et API REST. Technologies modernes React / Node.js.",
    categorie: "Web"
  },
  {
    id: "SRV003",
    titre: "Identite Visuelle",
    icone: "",
    prix_depart: "6 000 - 15 000 FCFA",
    delai_moyen: "2-4 jours",
    description_detaillee: "Creation complete de votre identite de marque : logo en haute resolution, palette de couleurs, typographie, charte graphique complete livree en PDF et fichiers sources.",
    categorie: "Design"
  },
  {
    id: "SRV004",
    titre: "Gestion de Donnees",
    icone: "",
    prix_depart: "30 000-100 000 FCFA",
    delai_moyen: "2-3 jours",
    description_detaillee: "Conception et mise en place de bases de donnees relationnelles, systemes de gestion (Excel avance, Google Sheets automatise, Airtable), dashboards analytiques et rapports automatises.",
    categorie: "Admin"
  },
  {
    id: "SRV005",
    titre: "CV & Dossiers Pro",
    icone: "",
    prix_depart: "2 000-5 000 FCFA",
    delai_moyen: "24-48h",
    description_detaillee: "Redaction et design professionnel de CV, lettres de motivation, dossiers de competences et portfolios PDF. Format ATS-friendly, design moderne adapte a votre secteur.",
    categorie: "Admin"
  },
  {
    id: "SRV006",
    titre: "Affiches & Flyers",
    icone: "",
    prix_depart: "5 000-10 000 FCFA",
    delai_moyen: "24-48h",
    description_detaillee: "Creation d'affiches evenementielles, flyers promotionnels, bannieres reseaux sociaux et publicites digitales. Livres en haute resolution, prets a l'impression ou diffusion digitale.",
    categorie: "Design"
  },
  {
    id: "SRV007",
    titre: "Automatisation Business",
    icone: "",
    prix_depart: "25 000 - 80 000 FCFA",
    delai_moyen: "3-7 jours",
    description_detaillee: "Automatisation de vos processus metier via Zapier, Make (Integromat), scripts Python ou Google Apps Script. Gain de temps garanti sur vos taches repetitives.",
    categorie: "Admin"
  },
  {
    id: "SRV008",
    titre: "Pack Reseaux Sociaux",
    icone: "",
    prix_depart: "10 000 - 15000 FCFA",
    delai_moyen: "2-3 jours",
    description_detaillee: "Creation de templates coherents pour vos reseaux sociaux (Instagram, LinkedIn, Facebook), guide de style editorial, kit de 30 visuels prets a publier.",
    categorie: "Design"
  },
  {
    id: "SRV009",
    titre: "Maintenance & Support",
    icone: "",
    prix_depart: "10000 - 25000FCFA/mois",
    delai_moyen: "Continu",
    description_detaillee: "Abonnement mensuel de maintenance pour vos sites et applications : mises a jour securite, sauvegardes quotidiennes, monitoring, corrections de bugs, support prioritaire par WhatsApp.",
    categorie: "Web"
  }
];

const PORTFOLIO_DATA = [
  { id: 1, titre: "CV Executif Premium", categorie: "Admin", desc: "Redesign CV pour consultant senior, format ATS + design.", image: "cv-executif.jpeg", bg: "#F8E8E0" },
  { id: 2, titre: "Site E-commerce Bijoux", categorie: "Web", desc: "Boutique en ligne complete avec paiement integre.", image: "ecommerce-bijoux.png", bg: "#E8E8E8" },
  { id: 3, titre: "App Web", categorie: "Web", desc: "Application web moderne avec interface utilisateur intuitive.", image: "appweb.jpeg", bg: "#FDE2D2" },
  { id: 4, titre: "Dashboard Analytique", categorie: "Admin", desc: "Tableau de bord Google Sheets avec KPIs automatises.", image: "dashboard.jpeg", bg: "#F8E8E0" },
  { id: 5, titre: "Landing Page SaaS", categorie: "Web", desc: "Page de conversion avec A/B testing integre.", image: "landing-saas.jpeg", bg: "#E8E8E8" },
  { id: 6, titre: "Affiches Festival", categorie: "Design", desc: "Serie de 12 affiches pour festival culturel.", image: "affiches-festival1.jpeg", bg: "#FDE2D2" },
];

/* ═══════════════════════════════════════════
   RENDER SERVICES
═══════════════════════════════════════════ */

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  const sel = document.getElementById('fservice');
  
  grid.innerHTML = SERVICES_CONFIG.map(s => `
    <div class="service-card" onclick="openModal('${s.id}')">
      <div class="service-title">${s.titre}</div>
      <p class="service-desc">${s.description_detaillee.substring(0,100)}...</p>
      <div class="service-footer">
        <div>
          <div class="service-price">${s.prix_depart}</div>
          <div class="service-delay">${s.delai_moyen}</div>
        </div>
        <button class="service-cta" onclick="event.stopPropagation();openModal('${s.id}')">Decouvrir</button>
      </div>
    </div>
  `).join('');
  
  SERVICES_CONFIG.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.titre;
    opt.textContent = s.titre;
    sel.appendChild(opt);
  });
}

/* ═══════════════════════════════════════════
   PORTFOLIO (No filtering - elegant grid)
═══════════════════════════════════════════ */

function renderPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(20px)';
  
  setTimeout(() => {
    grid.innerHTML = PORTFOLIO_DATA.map(p => `
      <div class="portfolio-item">
        <div class="portfolio-thumb" style="background:${p.bg}">
          <img src="images/${p.image}" alt="${p.titre}" class="portfolio-img" />
        </div>
        <div class="portfolio-body">
          <div class="portfolio-cat">${p.categorie}</div>
          <div class="portfolio-title">${p.titre}</div>
          <div class="portfolio-desc">${p.desc}</div>
        </div>
      </div>
    `).join('');
    
    grid.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 150);
}

/* ═══════════════════════════════════════════
   MODAL
═══════════════════════════════════════════ */

function genClientId() {
  return 'DN-' + Math.random().toString(36).substr(2,6).toUpperCase();
}

function openModal(id) {
  const s = SERVICES_CONFIG.find(x => x.id === id);
  if (!s) return;
  
  document.getElementById('modalTitle').textContent = s.titre;
  document.getElementById('modalPrice').textContent = s.prix_depart;
  document.getElementById('modalDelay').textContent = s.delai_moyen;
  document.getElementById('modalDesc').textContent = s.description_detaillee;
  
  const clientId = genClientId();
  const msg = encodeURIComponent(
`*BON DE COMMANDE DEVNOVA*
--------------------------
Service : ${s.titre}
Prix indicatif : ${s.prix_depart}
ID Client : ${clientId}
--------------------------
Je souhaite demarrer ce projet avec vous.`
  );
  
  // WhatsApp number
  document.getElementById('modalWA').href = `https://wa.me/2250799408398?text=${msg}`;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(e) {
  if (e.target === document.getElementById('modalOverlay')) {
    closeModalDirect();
  }
}

function closeModalDirect() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { 
  if (e.key === 'Escape') closeModalDirect(); 
});

/* ═══════════════════════════════════════════
   TOAST
═══════════════════════════════════════════ */

function showToast(msg, type = 'success') {
  const container = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span class="toast-icon">${type === 'success' ? 'OK' : 'X'}</span><span>${msg}</span>`;
  container.appendChild(t);
  
  requestAnimationFrame(() => { 
    requestAnimationFrame(() => { 
      t.classList.add('show'); 
    }); 
  });
  
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 500);
  }, 4000);
}

/* ═══════════════════════════════════════════
   CONTACT FORM
═══════════════════════════════════════════ */

async function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  btn.innerHTML = '<span>Envoi en cours...</span>';
  btn.disabled = true;

  const form = document.getElementById('contactForm');
  const data = new FormData(form);

  // Get form values
  const name = data.get('name');
  const email = data.get('email');
  const service = data.get('service');
  const message = data.get('message');
  
  // Generate unique ID
  const clientId = 'DN-' + Math.random().toString(36).substr(2,6).toUpperCase();
  
  // Create WhatsApp message with contact details
  const waMsg = encodeURIComponent(
`*NOUVELLE DEMANDE DE CONTACT*
------------------------------
*Client ID:* ${clientId}
*Nom:* ${name}
*Email:* ${email}
*Service:* ${service}
*Message:*
${message}
------------------------------
Envoyé depuis le site DevNova`
  );
  
  // Open WhatsApp with pre-filled message
  window.open(`https://wa.me/2250799408398?text=${waMsg}`, '_blank');
  
  showToast('Message envoyé avec succès !');
  form.reset();
  btn.innerHTML = '<span>Envoyer le message</span>';
  btn.disabled = false;
}

/* ═══════════════════════════════════════════
   NAV SCROLL + MOBILE
═══════════════════════════════════════════ */

window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

function toggleMenu() {
  const links = document.getElementById('navLinks');
  links.classList.toggle('open');
}

// Close nav on link click (mobile)
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      const navLinks = document.getElementById('navLinks');
      if (navLinks) {
        navLinks.classList.remove('open');
      }
    });
  });
});

/* ═══════════════════════════════════════════
   SCROLL REVEAL
═══════════════════════════════════════════ */

function initScrollReveal() {
  const els = document.querySelectorAll('.service-card, .portfolio-item, .value-item, .contact-inner, .about-content, .section-header');
  
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.style.opacity = '1';
        en.target.style.transform = 'translateY(0)';
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  
  els.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    obs.observe(el);
  });
}

/* ═══════════════════════════════════════════
   INIT
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  renderServices();
  renderPortfolio();
  setTimeout(initScrollReveal, 150);
});

