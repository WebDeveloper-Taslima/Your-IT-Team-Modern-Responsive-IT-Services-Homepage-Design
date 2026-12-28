/* ==========================================================================
   Your IT Team — Interactive Homepage Prototype
   - Live EN / FR bilingual toggle (verifies layout capacity for French copy)
   - Realistic "Book a 15-minute call" modal preview
   - Subtle sticky-header elevation on scroll
   ========================================================================== */

const translations = {
  en: {
    pageTitle: 'Your IT Team — Managed IT, Cybersecurity & Microsoft 365 Support',
    'brand.name': 'Your IT Team',
    'brand.tagline': 'Managed IT & Security',
    'nav.services': 'Services',
    'nav.pricing': 'Pricing',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'cta.book': 'Book a 15-minute call',
    'cta.pricing': 'See pricing',

    'hero.eyebrow': 'Managed IT for teams of 10 to 50 employees',
    'hero.headline': 'IT support from people who <span class="headline-accent">know your business</span><span class="brand-period">.</span>',
    'hero.intro': 'We help small businesses manage their computers, protect their systems, and get more out of Microsoft 365.',
    'hero.check1': 'No pressure or sales script',
    'hero.check2': 'Clear monthly pricing',
    'hero.check3': 'Support in English & French',
    'hero.cardTopTitle': 'Proactive care',
    'hero.cardTopSub': 'Security & Microsoft 365',
    'hero.cardBottomTitle': 'Dedicated small team',
    'hero.cardBottomSub': 'Same familiar people every call',

    'fit.kicker': 'Built for businesses like yours',
    'fit.title': '10–50 employee teams',
    'fit.item1': 'Offices & professional services',
    'fit.item2': 'Manufacturing & distribution',
    'fit.item3': 'Ongoing managed protection',
    'fit.item4': 'Bilingual EN & FR helpdesk',

    'services.eyebrow': 'What we take care of',
    'services.title': 'Reliable support for the technology your team uses every day.',
    'services.sub': 'One approachable partner to keep your devices running, your data protected, and your cloud tools organized.',

    'services.card1.title': 'Day-to-day IT support',
    'services.card1.desc': 'Friendly, responsive help when something slows your team down — paired with regular upkeep so issues happen less often.',
    'services.card1.b1': 'Fast remote & on-site helpdesk',
    'services.card1.b2': 'Computers, printers, Wi-Fi & network care',
    'services.card1.b3': 'Smooth new-hire setup & offboarding',
    'services.card1.link': 'Included in monthly plans',

    'services.card2.title': 'Cybersecurity',
    'services.card2.desc': 'Practical layers of protection against phishing, ransomware, and downtime — designed for small teams without slowing work.',
    'services.card2.b1': 'Endpoint protection & security patching',
    'services.card2.b2': 'MFA, email & phishing safeguards',
    'services.card2.b3': 'Monitored backups & recovery checks',
    'services.card2.link': 'See security coverage',

    'services.card3.title': 'Microsoft 365',
    'services.card3.desc': 'Get more value from the tools you already pay for — cleanly configured, backed up, and easy for your staff to use.',
    'services.card3.b1': 'Outlook, Teams & SharePoint setup',
    'services.card3.b2': 'User permissions & license cleanup',
    'services.card3.b3': 'Cloud backup & everyday guidance',
    'services.card3.link': 'Optimize your 365 setup',

    'services.note': 'Every plan brings IT support, cybersecurity, and Microsoft 365 together under one accountable team — no finger-pointing between vendors.',

    'mfg.chip': 'Office · Warehouse · Production floor',
    'mfg.eyebrow': 'Industry highlight',
    'mfg.title': 'Practical IT support for manufacturing and distribution.',
    'mfg.lead': 'Keep your office, warehouse, and production teams connected and supported.',
    'mfg.body': 'When floor Wi-Fi drops, a label printer stalls, or a shared workstation goes down, shipments wait. We help operations managers keep both the front office and the shop floor running reliably.',
    'mfg.b1': 'Dependable Wi-Fi across offices, docks, and production spaces',
    'mfg.b2': 'Support for rugged devices, barcode scanners, and label printers',
    'mfg.b3': 'Secure connections between your office software and warehouse floor',
    'mfg.otherTitle': 'Not in manufacturing?',
    'mfg.otherBody': 'We provide the same dependable support to professional offices, clinics, nonprofits, and growing local businesses of 10 to 50 people.',

    'about.eyebrow': 'Why teams stay with us',
    'about.title': 'Support from a small team that knows your setup.',
    'about.body': 'Most small business owners don’t want a giant call centre or a revolving door of strangers. We stay personal, organized, and easy to reach — so IT feels calm and predictable.',
    'about.p1.title': 'Direct access to real people',
    'about.p1.desc': 'Speak with technicians who recognize your name, office layout, and priorities.',
    'about.p2.title': 'Plain-language guidance',
    'about.p2.desc': 'Honest advice tied to budgets and business needs — never confusing tech jargon.',
    'about.p3.title': 'Documented from day one',
    'about.p3.desc': 'Every workstation, license, and backup is cleanly tracked so nothing falls through the cracks.',
    'about.quote': '“They know both our office team and our warehouse setup. Things get fixed quickly, and we always understand what we’re paying for.”',
    'about.quoteAuthor': 'Operations Manager',
    'about.quoteRole': 'Sample testimonial · 32-person distribution team',

    'steps.eyebrow': 'How to get started',
    'steps.title': 'Three simple steps to calmer IT.',
    'steps.s1.title': 'Book a 15-minute call',
    'steps.s1.desc': 'Share your team size, tools, and what’s currently slowing you down or causing headaches.',
    'steps.s2.title': 'Get a clear monthly plan',
    'steps.s2.desc': 'We review your setup and walk through straightforward options tailored to your business.',
    'steps.s3.title': 'We handle the rest',
    'steps.s3.desc': 'We document your environment and transition your team smoothly with minimal disruption.',

    'pricing.eyebrow': 'Simple monthly plans',
    'pricing.title': 'Straightforward monthly IT support.',
    'pricing.body': 'See what’s included and how we build a plan around your business.',
    'pricing.b1': 'Clear per-user monthly structure',
    'pricing.b2': 'No surprise invoices for routine support',
    'pricing.b3': 'Flexible as your headcount grows or shifts',
    'pricing.askQuote': 'Or book a quick call for a custom quote',
    'pricing.p1.tier': 'Essential Care',
    'pricing.p1.title': 'Managed IT & Helpdesk',
    'pricing.p1.tag': 'Small offices',
    'pricing.p1.desc': 'Day-to-day helpdesk, monitoring, patching, Microsoft 365 user management, and core device protection.',
    'pricing.custom': 'Custom monthly quote · Per user',
    'pricing.p2.tier': 'Complete Coverage',
    'pricing.p2.title': 'IT, Security & Microsoft 365',
    'pricing.p2.tag': 'Most chosen',
    'pricing.p2.desc': 'Everything in Essential plus advanced cybersecurity, MFA & phishing defense, tested backups, and regular planning check-ins.',
    'pricing.custom2': 'Custom monthly quote · Built for 10–50 seats',
    'pricing.footnote': 'Every plan starts with a straightforward walkthrough of what’s included — before you commit to anything.',

    'final.eyebrow': 'Ready when you are',
    'final.title': 'Let’s talk about what your business needs from IT.',
    'final.body': 'Tell us about your team and setup in a relaxed 15-minute call. No technical jargon, no obligation — just clear answers.',
    'final.hours': 'Mon–Fri, 8:00 AM – 5:00 PM',

    'footer.desc': 'Ongoing managed IT, cybersecurity, and Microsoft 365 support for small businesses with 10 to 50 employees.',
    'footer.badge': 'Bilingual support · 10–50 employees',
    'footer.colCompany': 'Company',
    'footer.colServices': 'What we cover',
    'footer.colContact': 'Get in touch',
    'footer.privacy': 'Privacy Policy',
    'footer.lang': 'Français',
    'footer.copyright': '© 2026 Your IT Team. All rights reserved.',

    'modal.eyebrow': 'Introductory call',
    'modal.title': 'Book a 15-minute call',
    'modal.sub': 'Tell us a bit about your business and pick a preferred time. No obligation or sales pressure.',
    'modal.name': 'Your name',
    'modal.company': 'Company & team size',
    'modal.email': 'Work email',
    'modal.time': 'Preferred window',
    'modal.slot1': 'Morning (9–12)',
    'modal.slot2': 'Afternoon (1–4)',
    'modal.slot3': 'Either works',
    'modal.submit': 'Request 15-minute call',
    'modal.successTitle': 'Thanks — we’ll be in touch shortly.',
    'modal.successBody': 'This is an interactive mockup preview. On the live website, your call request would be confirmed immediately with a calendar invite.',
    'modal.done': 'Back to homepage'
  },

  fr: {
    pageTitle: 'Votre Équipe TI — Services TI gérés, cybersécurité et Microsoft 365',
    'brand.name': 'Votre Équipe TI',
    'brand.tagline': 'TI gérées et sécurité',
    'nav.services': 'Services',
    'nav.pricing': 'Tarification',
    'nav.about': 'À propos',
    'nav.contact': 'Nous joindre',
    'cta.book': 'Réserver un appel (15 min)',
    'cta.pricing': 'Voir les tarifs',

    'hero.eyebrow': 'Services TI gérés pour équipes de 10 à 50 employés',
    'hero.headline': 'Un soutien TI offert par des gens qui <span class="headline-accent">connaissent votre entreprise</span><span class="brand-period">.</span>',
    'hero.intro': 'Nous aidons les petites entreprises à gérer leurs ordinateurs, protéger leurs systèmes et tirer le maximum de Microsoft 365.',
    'hero.check1': 'Aucune pression commerciale',
    'hero.check2': 'Tarification mensuelle claire',
    'hero.check3': 'Service en français et anglais',
    'hero.cardTopTitle': 'Suivi proactif',
    'hero.cardTopSub': 'Sécurité et Microsoft 365',
    'hero.cardBottomTitle': 'Équipe dédiée à taille humaine',
    'hero.cardBottomSub': 'Les mêmes personnes à chaque appel',

    'fit.kicker': 'Conçu pour des PME comme la vôtre',
    'fit.title': 'Équipes de 10 à 50 employés',
    'fit.item1': 'Bureaux et services professionnels',
    'fit.item2': 'Fabrication et distribution',
    'fit.item3': 'Protection continue et gérée',
    'fit.item4': 'Soutien bilingue FR et EN',

    'services.eyebrow': 'Ce dont nous prenons soin',
    'services.title': 'Un soutien fiable pour les outils que votre équipe utilise chaque jour.',
    'services.sub': 'Un seul partenaire accessible pour garder vos appareils performants, vos données protégées et vos outils infonuagiques bien organisés.',

    'services.card1.title': 'Soutien TI au quotidien',
    'services.card1.desc': 'Une aide rapide et courtoise lorsqu’un imprévu ralentit votre équipe — combinée à un entretien régulier pour prévenir les pannes.',
    'services.card1.b1': 'Assistance rapide à distance et sur place',
    'services.card1.b2': 'Postes, imprimantes, Wi-Fi et réseau',
    'services.card1.b3': 'Intégration et départ d’employés fluides',
    'services.card1.link': 'Inclus dans nos forfaits mensuels',

    'services.card2.title': 'Cybersécurité',
    'services.card2.desc': 'Des protections concrètes contre l’hameçonnage, les rançongiciels et les pannes — adaptées aux PME sans ralentir le travail.',
    'services.card2.b1': 'Protection des postes et mises à jour',
    'services.card2.b2': 'MFA, courriel et défense anti-hameçonnage',
    'services.card2.b3': 'Sauvegardes suivies et tests de reprise',
    'services.card2.link': 'Découvrir notre protection',

    'services.card3.title': 'Microsoft 365',
    'services.card3.desc': 'Profitez pleinement des outils que vous payez déjà — bien configurés, sauvegardés et faciles à utiliser pour toute l’équipe.',
    'services.card3.b1': 'Configuration Outlook, Teams et SharePoint',
    'services.card3.b2': 'Gestion des accès et optimisation des licences',
    'services.card3.b3': 'Sauvegarde infonuagique et conseils pratiques',
    'services.card3.link': 'Optimiser votre environnement 365',

    'services.note': 'Chaque forfait réunit le soutien TI, la cybersécurité et Microsoft 365 sous une seule équipe responsable — fini les renvois de balle entre fournisseurs.',

    'mfg.chip': 'Bureau · Entrepôt · Plancher de production',
    'mfg.eyebrow': 'Secteur mis de l’avant',
    'mfg.title': 'Un soutien TI concret pour la fabrication et la distribution.',
    'mfg.lead': 'Gardez vos équipes de bureau, d’entrepôt et de production connectées et soutenues.',
    'mfg.body': 'Lorsqu’un réseau Wi-Fi faiblit, qu’une imprimante d’étiquettes s’arrête ou qu’un poste partagé tombe en panne, les expéditions attendent. Nous aidons vos gestionnaires à garder chaque secteur opérationnel.',
    'mfg.b1': 'Wi-Fi fiable dans les bureaux, quais et aires de production',
    'mfg.b2': 'Soutien pour tablettes robustes, lecteurs de codes-barres et imprimantes',
    'mfg.b3': 'Liens sécurisés entre vos logiciels de bureau et le plancher',
    'mfg.otherTitle': 'Pas dans le manufacturier ?',
    'mfg.otherBody': 'Nous offrons la même rigueur aux bureaux professionnels, cliniques, organismes et entreprises locales de 10 à 50 personnes.',

    'about.eyebrow': 'Pourquoi les équipes restent avec nous',
    'about.title': 'Une petite équipe qui connaît vraiment votre installation.',
    'about.body': 'La plupart des propriétaires de PME ne veulent pas d’un immense centre d’appels. Nous restons accessibles, organisés et humains pour que vos TI demeurent simples et prévisibles.',
    'about.p1.title': 'Accès direct à de vraies personnes',
    'about.p1.desc': 'Parlez à des techniciens qui reconnaissent votre nom, vos lieux et vos priorités.',
    'about.p2.title': 'Conseils en langage clair',
    'about.p2.desc': 'Des recommandations honnêtes liées à votre budget et vos objectifs — sans jargon inutile.',
    'about.p3.title': 'Documentation complète dès le départ',
    'about.p3.desc': 'Chaque poste, licence et sauvegarde est rigoureusement suivi pour éviter les mauvaises surprises.',
    'about.quote': '« Ils connaissent aussi bien nos bureaux que notre entrepôt. Les problèmes sont réglés vite et nous comprenons toujours ce que nous payons. »',
    'about.quoteAuthor': 'Directrice des opérations',
    'about.quoteRole': 'Témoignage exemple · Équipe de distribution (32 personnes)',

    'steps.eyebrow': 'Comment démarrer',
    'steps.title': 'Trois étapes simples vers des TI plus sereines.',
    'steps.s1.title': 'Réservez un appel de 15 min',
    'steps.s1.desc': 'Présentez votre équipe, vos outils et ce qui vous ralentit ou vous préoccupe actuellement.',
    'steps.s2.title': 'Recevez un plan clair',
    'steps.s2.desc': 'Nous évaluons votre situation et présentons des options mensuelles adaptées à votre réalité.',
    'steps.s3.title': 'Nous prenons le relais',
    'steps.s3.desc': 'Nous documentons votre environnement et assurons une transition fluide sans interrompre vos activités.',

    'pricing.eyebrow': 'Forfaits mensuels simples',
    'pricing.title': 'Une tarification mensuelle transparente.',
    'pricing.body': 'Voyez ce qui est inclus et comment nous bâtissons un forfait adapté à votre entreprise.',
    'pricing.b1': 'Structure mensuelle claire par utilisateur',
    'pricing.b2': 'Aucune facture surprise pour le soutien courant',
    'pricing.b3': 'Flexible selon l’évolution de votre équipe',
    'pricing.askQuote': 'Ou réservez un appel pour une soumission sur mesure',
    'pricing.p1.tier': 'Soins essentiels',
    'pricing.p1.title': 'TI gérées et centre d’aide',
    'pricing.p1.tag': 'Petits bureaux',
    'pricing.p1.desc': 'Assistance quotidienne, surveillance, mises à jour, gestion Microsoft 365 et protection de base des appareils.',
    'pricing.custom': 'Soumission mensuelle sur mesure · Par utilisateur',
    'pricing.p2.tier': 'Couverture complète',
    'pricing.p2.title': 'TI, sécurité et Microsoft 365',
    'pricing.p2.tag': 'Le plus choisi',
    'pricing.p2.desc': 'Tout ce qui est inclus dans Essentiel, plus cybersécurité avancée, MFA, défense anti-hameçonnage, sauvegardes testées et suivis.',
    'pricing.custom2': 'Soumission mensuelle sur mesure · 10 à 50 postes',
    'pricing.footnote': 'Chaque forfait débute par une présentation claire de ce qui est inclus — avant tout engagement.',

    'final.eyebrow': 'Prêts quand vous l’êtes',
    'final.title': 'Parlons de ce dont votre entreprise a besoin en TI.',
    'final.body': 'Présentez-nous votre équipe lors d’un appel simple de 15 minutes. Aucun jargon technique, aucune obligation — seulement des réponses claires.',
    'final.hours': 'Lun–Ven, 8 h à 17 h',

    'footer.desc': 'Services TI gérés, cybersécurité et soutien Microsoft 365 continus pour les PME de 10 à 50 employés.',
    'footer.badge': 'Soutien bilingue · 10 à 50 employés',
    'footer.colCompany': 'Entreprise',
    'footer.colServices': 'Nos services',
    'footer.colContact': 'Nous joindre',
    'footer.privacy': 'Politique de confidentialité',
    'footer.lang': 'English',
    'footer.copyright': '© 2026 Votre Équipe TI. Tous droits réservés.',

    'modal.eyebrow': 'Appel d’introduction',
    'modal.title': 'Réserver un appel de 15 minutes',
    'modal.sub': 'Parlez-nous brièvement de votre entreprise et choisissez un moment. Sans obligation.',
    'modal.name': 'Votre nom',
    'modal.company': 'Entreprise et taille de l’équipe',
    'modal.email': 'Courriel professionnel',
    'modal.time': 'Plage préférée',
    'modal.slot1': 'Matin (9 h–12 h)',
    'modal.slot2': 'Après-midi (13 h–16 h)',
    'modal.slot3': 'Flexible',
    'modal.submit': 'Demander un appel de 15 min',
    'modal.successTitle': 'Merci — nous vous contacterons sous peu.',
    'modal.successBody': 'Ceci est un aperçu interactif de la maquette. Sur le site final, votre demande serait confirmée immédiatement avec une invitation au calendrier.',
    'modal.done': 'Retour à l’accueil'
  }
};

let currentLang = 'en';

function applyLanguage(lang) {
  currentLang = lang;
  const dict = translations[lang];
  document.documentElement.lang = lang;
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key]) el.innerHTML = dict[key];
  });

  const headerToggleLabel = document.getElementById('lang-toggle-label');
  if (headerToggleLabel) {
    headerToggleLabel.textContent = lang === 'en' ? 'FR' : 'EN';
  }
}

function toggleLanguage() {
  applyLanguage(currentLang === 'en' ? 'fr' : 'en');
}

// Header scroll shadow
const siteHeader = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 12) {
    siteHeader.classList.add('is-scrolled');
  } else {
    siteHeader.classList.remove('is-scrolled');
  }
}, { passive: true });

// Language switchers
document.getElementById('lang-toggle')?.addEventListener('click', toggleLanguage);
document.getElementById('footer-lang-toggle')?.addEventListener('click', toggleLanguage);

// Allow ?lang=fr URL query for easy side-by-side screenshots/reviews
const params = new URLSearchParams(window.location.search);
if (params.get('lang') === 'fr') {
  applyLanguage('fr');
}

// Booking modal interactions
const modal = document.getElementById('booking-modal');
const formView = document.getElementById('booking-form-view');
const successView = document.getElementById('booking-success-view');
const bookingForm = document.getElementById('booking-form');

function openModal() {
  formView.hidden = false;
  successView.hidden = true;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-booking]').forEach((btn) => {
  btn.addEventListener('click', openModal);
});

document.getElementById('modal-close')?.addEventListener('click', closeModal);
document.getElementById('modal-done')?.addEventListener('click', closeModal);

modal?.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('is-open')) {
    closeModal();
  }
});

// Slot selector buttons
document.querySelectorAll('.slot-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.slot-btn').forEach((b) => b.classList.remove('is-selected'));
    btn.classList.add('is-selected');
  });
});

bookingForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  formView.hidden = true;
  successView.hidden = false;
  bookingForm.reset();
});
