// FR translations. English text lives in the HTML and is captured on load.
const FR = {
  "nav.about": "À propos",
  "nav.experience": "Expérience",
  "nav.skills": "Compétences",
  "nav.education": "Formation",
  "nav.contact": "Contact",

  "hero.kicker": "Bonjour, je suis",
  "hero.lead": "Je construis des plateformes data de bout en bout qui transforment des données industrielles brutes en décisions concrètes, de l'ingestion jusqu'aux dashboards utilisés en atelier comme en comité de direction.",
  "hero.location": "Paris, France · Liège, Belgique",
  "hero.cta": "Me contacter",

  "stats.machines": "centres d'usinage dont je suis le référent data",
  "stats.corrections": "de corrections manuelles de données",
  "stats.rows": "lignes de données satellite traitées",

  "about.title": "À propos",
  "about.p1": "Je suis un professionnel de la data, spécialisé en Data Engineering et Analytics. Chez Safran Blades, j'ai conçu, construit et je pilote l'infrastructure data qui alimente le Data Warehouse de l'usine.",
  "about.p2": "Je privilégie des solutions techniquement solides et réellement adoptées par les équipes qui en ont besoin. Cela veut dire travailler au plus près des ingénieurs, de la qualité et de la direction, pas seulement écrire des pipelines.",
  "about.pillar1.title": "Plateforme & ingénierie data",
  "about.pillar1.text": "Pipelines ELT avec DLT, dbt et Dagster : modèles incrémentaux, macros, orchestration, merge requests et revue de code.",
  "about.pillar2.title": "Qualité & ownership des données",
  "about.pillar2.text": "Définition et application de standards qualité avec les ingénieurs méthodes, dont les indicateurs de capabilité (Cp, Cpk, Pp, Ppk).",
  "about.pillar3.title": "Analytics & dashboards",
  "about.pillar3.text": "Modélisation en étoile, dashboards Superset et Grafana, et formation des équipes à l'analyse en autonomie.",

  "project.title": "Projet phare",
  "project.text": "Un dashboard qui consolide les données aubes dont la Qualité a besoin pour le reporting client. Je l'ai modélisé en schéma en étoile, maquetté, prototypé dans Superset avec des données synthétiques, puis validé sur données réelles, ce qui a mis en évidence des problèmes qualité concrets. Je l'ai présenté au CEO et au comité de direction.",
  "project.s1": "Schéma en étoile",
  "project.s2": "Maquette",
  "project.s3": "Prototype Superset",
  "project.s4": "Validation sur données réelles",
  "project.s5": "Présentation au CODIR",

  "exp.title": "Expérience",
  "exp.safran.date": "Juil. 2025 – Aujourd'hui",
  "exp.safran.b1": "Conception et construction d'un pipeline ELT (DLT, dbt, Dagster) alimentant le Data Warehouse de l'usine. Je suis responsable de toute la couche dbt (modèles incrémentaux, macros, orchestration), déployée en production via merge requests et revue de code.",
  "exp.safran.b2": "Référent data (SPOC) pour les 42 centres d'usinage de l'usine, en lien avec les ingénieurs méthodes pour définir et faire respecter les standards qualité des données capteurs.",
  "exp.safran.b3": "Standardisation des règles qualité et des contrôles de validation sur les données aubes : −50 % de corrections manuelles et des rapports clients plus fiables.",
  "exp.titans.date": "Juil. 2025 – Aujourd'hui",
  "exp.techni.date": "Mars 2025 – Mai 2025",
  "exp.techni.b1": "Identification de prospects qualifiés parmi les acteurs de l'ingénierie, du design et de la performance technique en France, avec un focus sur la délivrabilité, la qualité des données et les aspects techniques du service.",
  "exp.ses.date": "Févr. 2024 – Août 2024",
  "exp.ses.b1": "Prétraitement de données satellite pour alimenter des dashboards Power BI (~100 millions de lignes).",
  "exp.ses.b2": "Ajout de sélection de variables à un modèle de machine learning qui détecte les interférences dans un spectre.",
  "exp.ses.b3": "Développement d'un système Python qui charge des fichiers de logs dans SQLite pour détecter quand une machine est à l'arrêt et pendant combien de temps.",
  "exp.ses.b4": "Simulation de satellites avec le logiciel STK.",
  "exp.lallemand.date": "Avr. 2023 – Août 2023",
  "exp.lallemand.b1": "Création d'un pipeline pour l'équipe R&D afin d'analyser le comportement des ruminants : nettoyage, création d'indicateurs, modélisation et visualisation à chaque étape.",
  "exp.lallemand.b2": "Un poste a été créé à la suite de mon stage.",
  "exp.cargill.date": "Juil. 2022 – Août 2022",
  "exp.cargill.b1": "Optimisation d'un programme d'amélioration continue pour le département Export.",
  "exp.daher.date": "Juil. 2020 – Août 2020",
  "exp.daher.role": "Magasinier",
  "exp.daher.b1": "Coordination de la livraison de pièces aéronautiques et application des procédures de gestion des risques pour certains produits chimiques.",

  "skills.title": "Compétences",
  "skills.eng": "Data engineering",
  "skills.lang": "Langages & modélisation",
  "skills.viz": "Analytics & BI",
  "skills.quality": "Qualité & collaboration",
  "skills.stake": "Gestion des parties prenantes",

  "edu.title": "Formation & certifications",
  "edu.degree": "Diplôme d'ingénieur, Informatique & Statistique",
  "edu.certs": "Certifications",
  "edu.languages": "Langues",
  "edu.fr": "Français",
  "edu.native": "· langue maternelle",
  "edu.en": "Anglais",
  "edu.pro": "· courant (professionnel)",
  "edu.de": "Allemand",
  "edu.limited": "· notions professionnelles",

  "contact.title": "Contact",
  "contact.text": "Ouvert aux échanges sur des projets et opportunités en data engineering. Le plus rapide pour me joindre : par email ou LinkedIn.",
};

const nodes = document.querySelectorAll("[data-i18n]");
const EN = {};
nodes.forEach((el) => { EN[el.dataset.i18n] = el.textContent; });

function setLang(lang) {
  const dict = lang === "fr" ? FR : EN;
  nodes.forEach((el) => {
    const t = dict[el.dataset.i18n];
    if (t) el.textContent = t;
  });
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });
  try { localStorage.setItem("lang", lang); } catch (_) {}
}

document.querySelectorAll(".lang-switch button").forEach((b) => {
  b.addEventListener("click", () => setLang(b.dataset.lang));
});

let saved = null;
try { saved = localStorage.getItem("lang"); } catch (_) {}
const initial = saved || ((navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en");
if (initial !== "en") setLang(initial);

document.getElementById("year").textContent = new Date().getFullYear();

// Reveal on scroll
const revealables = document.querySelectorAll(".section, .stats");
revealables.forEach((el) => el.classList.add("reveal"));
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
    });
  }, { threshold: 0.08 });
  revealables.forEach((el) => io.observe(el));
} else {
  revealables.forEach((el) => el.classList.add("visible"));
}
