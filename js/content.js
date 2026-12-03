/* =====================================================================
   CONTENU DU SITE — c'est le seul fichier à modifier pour changer les textes et les images.

   TEXTES : remplace le texte entre guillemets.
   IMAGES : copie l'image dans le dossier « images/ », puis écris son chemin, par exemple
            image: "images/portrait.jpg"
            Laisse "" pour garder l'emplacement vide (une icône d'image s'affiche à sa place).
   Astuce : sur la page, glisse une image sur un emplacement vide pour la prévisualiser ;
            un message te dit quelle ligne remplir ici.
   ===================================================================== */
window.CONTENT = {
  title: "MAXIM COMPS",

  /* Textes latéraux : chaque ligne devient une colonne de runes + une ligne verticale */
  side: {
    hero: ["Lorem ipsum dolor", "Lorem ipsum dolor sit amet — 000 / 000"],
    heroRight: ["Consectetur", "Consectetur adipiscing elit"],
    collection: ["Sed do eiusmod", "Sed do eiusmod tempor incididunt"],
    collectionRight: ["Ut labore", "Ut labore et dolore magna aliqua"],
    cards: ["Ut enim ad minim", "Ut enim ad minim veniam — 000 / 000"],
    cardsRight: ["Quis nostrud", "Quis nostrud exercitation"],
    end: ["Duis aute irure", "Duis aute irure dolor in reprehenderit"]
  },

  hero: {
    kicker: "Lorem 000 / 000 — ipsum",
    wall: ["LOREM", "IPSUMDO", "LORSITA"],
    wallSub: "Lorem ipsum dolor sit amet",
    details: [
      ["Lorem", "Ipsum dolor sit"],
      ["Amet", "Consectetur adipiscing"],
      ["Elit", "Sed do eiusmod"],
      ["Tempor", "Incididunt ut labore"],
      ["Dolore", "Magna aliqua · ut enim"],
      ["Minim", "Veniam quis nostrud"]
    ],
    quote: "« Lorem ipsum dolor sit amet, consectetur adipiscing elit. »",
    button: "Lorem ipsum +",
    button2: "Dolor sit ↓",
    popupTitle: "Lorem ipsum",
    popupNum: "000 / 000",
    popupText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    image: "",            /* portrait détouré (png transparent conseillé) */
    serial: "000 / 000"
  },

  collection: {
    kicker: "00 — Lorem",
    wall: ["LOREMIPSUM", "LOREMIPSUM", "Dolor sit amet · consectetur", "LOREMIPSUM", "LOREMIPSUM"],
    tags: "Lorem · ipsum · dolor · sit · amet · consectetur · adipiscing · elit",
    /* 8 vitrines ; texture : marbre, leopard, zebre, ecailles, serpent, textile, verre, papier */
    tiles: [
      { title: "Lorem", count: "000 / 000", texture: "leopard", image: "", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
      { title: "Ipsum", count: "000 / 000", texture: "zebre", image: "", text: "Sed do eiusmod tempor incididunt ut labore et dolore." },
      { title: "Dolor", count: "000 / 000", texture: "ecailles", image: "", text: "Ut enim ad minim veniam, quis nostrud exercitation." },
      { title: "Sit", count: "000 / 000", texture: "textile", image: "", text: "Duis aute irure dolor in reprehenderit in voluptate." },
      { title: "Amet", count: "000 / 000", texture: "serpent", image: "", text: "Excepteur sint occaecat cupidatat non proident." },
      { title: "Elit", count: "000 / 000", texture: "verre", image: "", text: "Sunt in culpa qui officia deserunt mollit anim." },
      { title: "Sed", count: "000", texture: "papier", image: "", text: "Nemo enim ipsam voluptatem quia voluptas sit." },
      { title: "Do", count: "000", texture: "marbre", image: "", text: "Neque porro quisquam est, qui dolorem ipsum." }
    ]
  },

  cards: {
    kicker: "00 — Lorem",
    wall: ["LOREM", "IPSUM", "DOLOR"],
    wallSub: "Lorem ipsum dolor sit amet",
    button: "Lorem ipsum →",
    /* 5 cartes photo */
    items: [
      { title: "Lorem", number: "000/000", image: "", text: "Lorem ipsum dolor sit amet." },
      { title: "Ipsum", number: "000/000", image: "", text: "Consectetur adipiscing elit." },
      { title: "Dolor", number: "000/000", image: "", text: "Sed do eiusmod tempor." },
      { title: "Sit", number: "000/000", image: "", text: "Incididunt ut labore." },
      { title: "Amet", number: "000/000", image: "", text: "Et dolore magna aliqua." }
    ]
  },

  quote: {
    text: "« Lorem ipsum dolor sit amet. »",
    author: "— Lorem ipsum, dolor sit amet"
  },

  contact: {
    kicker: "00 — Lorem",
    lines: ["Lorem · ipsum dolor", "Sit amet · consectetur", "lorem@ipsum.dolor"],
    small: "Lorem ipsum dolor sit amet",
    wall: ["LOREM", "IPSUM ?", "IPSUM ?"]
  },

  /* Onglets du menu : seul l'accueil est prêt, les autres affichent « En travaux » */
  menu: ["Accueil", "Dessins", "Photos", "Giamorte", "Jeux", "Applis", "Stream"],
  workInProgress: "En travaux"
};
