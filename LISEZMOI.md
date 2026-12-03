# MAXIM COMPS — site

Site statique (HTML, CSS, JavaScript), sans installation ni compilation. Vercel le met en ligne à chaque `git push` sur `main`.

## Changer un texte ou une image

Tout se règle dans **`js/content.js`** :

- **Texte** : remplace ce qui est entre guillemets.
- **Image** : copie le fichier dans **`images/`**, puis écris son chemin à la bonne clé, par exemple
  `image: "images/portrait.jpg"`. Laisse `""` pour garder l'emplacement vide.

Chaque emplacement vide affiche une icône d'image et **le nom de la clé à remplir** (par exemple `hero.image`,
`collection.tiles.0.image`, `cards.items.2.image`). Glisse une image sur un emplacement pour la prévisualiser :
un message rappelle quoi écrire dans `content.js` (l'aperçu ne s'enregistre pas).

Les **textes de côté** (`side` dans `content.js`) deviennent automatiquement des colonnes de runes (alphabet inventé, une rune par lettre)
suivies d'une ligne verticale.

## Voir le site sur son PC

Ouvre `index.html` dans le navigateur, ou, depuis ce dossier :

```
python -m http.server 8000
```

puis http://localhost:8000. Ajoute `?statique` à l'adresse pour couper les animations.

## Ce qui est prêt

- Page d'accueil : héro, collection (8 vitrines), cartes, citation, contact.
- Menu : les onglets autres que l'accueil affichent « En travaux ».
- Curseur losange + point, palette tirée au hasard parmi 13 à chaque visite (bouton « ↻ Palette »).
- Textures dans `textures/` (Wikimedia Commons, Openverse) : certaines ont une licence non commerciale, à remplacer avant un usage commercial.
