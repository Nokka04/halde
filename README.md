# HALDE

Site vitrine et boutique de démonstration pour une marque fictive de vêtements de montagne, en français et en anglais.

Interface et animations adaptées d'un modèle existant, code réécrit, marque fictive. Aucune commande n'est traitée et aucun message n'est envoyé.

Projet de portfolio d'Alioune Cisse. Images générées par IA.

## Pages

| Adresse | Contenu |
|---|---|
| `/` | Accueil : préchargement, matrice de points, bandeau défilant, portrait emboîté |
| `/collection` | Les 30 pièces, filtres par catégorie et par couleur |
| `/histoire` | Le récit et le mur d'images qui grossit au défilement |
| `/veste-arete` | La fiche produit |
| `/lookbook` | La sphère de photos en 3D |
| `/contact` | Les adresses de contact |

## Lancer le site

```bash
npm install
npm run dev
```

Version de production : `npm run build`, puis `npm start`.

## Technique

- Next.js et React, CSS Modules
- GSAP (ScrollTrigger, SplitText) pour les animations, Lenis pour le défilement lissé
- three.js pour la sphère du lookbook, un simple canvas pour les points de l'accueil
- zustand pour le panier et la langue

## Organisation

- `src/app` : une page par dossier
- `src/components` : menu, sac, rideau de transition, textes animés, sections
- `src/lib` : animations, défilement, traductions, panier
- `src/data` : la liste des produits
- `public` : les images, rangées par page

Si le visiteur demande moins d'animations dans son système, le préchargement et les apparitions de textes sont supprimés, et le rideau devient un simple fondu.

## Où modifier

- Textes : `src/lib/i18n.js`
- Produits : `src/data/products.js`
- Crédit et lien du portfolio : `src/lib/credit.js`
