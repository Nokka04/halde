"use client";
import { create } from "zustand";

export const useLangStore = create((set) => ({
  lang: "fr",
  setLang: (lang) => {
    try {
      window.localStorage.setItem("halde-lang", lang);
    } catch {}
    set({ lang });
  },
}));

const dict = {
  fr: {
    meta: {
      title: "HALDE | Vêtements techniques de montagne",
      description: "HALDE conçoit des vêtements techniques pour la montagne. Projet concept, marque fictive.",
    },
    home: {
      title: "Habillés pour la pente",
      season: "Hiver 26/27",
      line: "Ligne Arête",
      aboutTag: "Des vêtements dessinés par le terrain",
      aboutTitle: "Trois couches, rien de trop. De quoi partir tôt et rentrer tard.",
      aboutFoot: "/ Halde : versant, en allemand /",
      featTag: "Sélection",
      featTitle: ["Pièces", "choisies"],
      featLink: "Voir la collection",
    },
    marquee: {
      one: "Le vent décide, la veste répond",
      two: "Partir avant le jour, rentrer après lui",
      tag: "[ Veste Arête ]",
      title: "Le froid reste dehors",
    },
    text: {
      title: "Moins de poids, plus de montagne.",
      one: "Chaque pièce part d'une question simple : à quoi sert-elle quand le temps tourne ? Une poche se trouve avec des gants. Une capuche suit le regard. Le reste, on l'enlève.",
      two: "Les couches se superposent sans se gêner. Une première pour la peau, une deuxième pour la chaleur, une troisième contre le vent et la pluie. Chacune se porte aussi seule.",
    },
    peel: {
      one: "Altitude : 2 840 m",
      two: "Modèle : HALDE_001",
      three: "Vent : nord",
      title: "La montagne donne le rythme",
      left: "Vent",
      right: "Neige",
    },
    cta: {
      copy: "Des coupes amples pour bouger, des matières mates pour durer, un point orange pour se retrouver.",
      title: "Taillés pour le mauvais temps",
      button: "Voir la collection",
    },
    form: {
      title: "Une lettre par saison.",
      copy: "Les nouvelles pièces, les réparations et les récits de sortie.",
      placeholder: "Votre e-mail",
      send: "Envoyer",
      foot: "Quatre envois par an, pas un de plus.",
    },
    footer: {
      nav: "Plan du site",
      follow: "Suivre",
      place: "Atelier",
      address: ["Atelier HALDE", "Quelque part dans les Alpes", "Marque fictive"],
      rights: "Projet concept, marque fictive.",
      credit: "Adaptation :",
    },
    nav: {
      home: "Accueil",
      shop: "Collection",
      story: "Histoire",
      contact: "Contact",
      root: "Menu",
      more: "Explorer",
      gear: "Pièces phares",
      piece: "Veste Arête",
      toggle: "Ouvrir ou fermer le menu",
      switchLabel: "Switch to English",
    },
    story: {
      a: ["Trois couches,", "Une seule idée,", "Rien de trop."],
      b: ["Pensé pour la pente,", "Porté partout."],
      title: "L'histoire derrière la troisième couche",
      c: ["La première pour la peau,", "La deuxième pour la chaleur,", "La troisième pour le vent."],
      ref: "[ HALDE / 0001 ]",
      one: "HALDE est née d'une descente écourtée par la pluie. Trop de vêtements dans le sac, aucun de vraiment utile. Nous avons repris la garde-robe de montagne à zéro, avec trois couches qui fonctionnent ensemble.",
      two: "Nous dessinons peu de pièces et nous les gardons longtemps. Des coupes droites, des couleurs prises au glacier et à la roche, une touche d'orange qui se voit de loin. Une veste HALDE doit servir au sommet comme sur le quai du train.",
    },
    look: { one: "[ Lookbook 26/27 ]", two: "[ Glisser pour tourner ]" },
    contact: {
      title: "Une question avant de partir ? Écrivez-nous.",
      a: "Conseils et tailles",
      b: "Commandes et réparations",
      copy: "Les nouvelles pièces et les ateliers de réparation, annoncés d'abord ici.",
      big: "Restons encordés",
    },
    unit: {
      name: "Veste Arête",
      color: "Couleur",
      size: "Taille",
      add: "Ajouter au sac",
      save: "Mettre de côté",
      specTitle: "Caractéristiques",
      spec: [
        "Une veste trois couches au toucher mat, conçue pour la pluie, le vent et la neige humide. La capuche se règle d'une main et le col monte jusqu'au nez.",
        "Les coutures sont étanchées, les poignets s'ajustent sur les gants et les poches restent accessibles avec un baudrier. Coupe droite, assez ample pour une doudoune dessous.",
      ],
      shipTitle: "Livraison et retours",
      ship: [
        "Cette boutique est une démonstration : aucune commande n'est traitée et rien n'est expédié. Dans la version réelle, le suivi arriverait par e-mail au départ du colis.",
        "Les retours seraient acceptés sous 14 jours pour un article non porté, et chaque veste pourrait revenir à l'atelier pour être réparée.",
      ],
      related: "À porter avec",
    },
    shop: { title: "La collection d'hiver", filters: "Filtres" },
    tags: { All: "Tout", base: "Première couche", mid: "Isolation", shell: "Protection" },
    cart: {
      bag: "Sac",
      close: "Fermer",
      empty: "Votre sac est vide",
      remove: "Retirer",
      total: "Total",
      checkout: "Commander",
      add: "Ajouter au sac",
    },
  },
  en: {
    meta: {
      title: "HALDE | Technical mountain clothing",
      description: "HALDE designs technical clothing for the mountains. Concept project, fictional brand.",
    },
    home: {
      title: "Dressed for the slope",
      season: "Winter 26/27",
      line: "Arête line",
      aboutTag: "Clothing drawn by the terrain",
      aboutTitle: "Three layers, nothing spare. Made for early starts and late returns.",
      aboutFoot: "/ Halde: hillside, in German /",
      featTag: "Selection",
      featTitle: ["Chosen", "pieces"],
      featLink: "View the collection",
    },
    marquee: {
      one: "The wind decides, the jacket answers",
      two: "Leave before daylight, return after it",
      tag: "[ Arête jacket ]",
      title: "Keep the cold outside",
    },
    text: {
      title: "Less weight, more mountain.",
      one: "Every piece starts with a simple question: what is it for when the weather turns? A pocket you can find with gloves on. A hood that follows your eyes. We remove the rest.",
      two: "The layers stack without getting in each other's way. One for the skin, one for warmth, one against wind and rain. Each of them also works on its own.",
    },
    peel: {
      one: "Altitude: 2,840 m",
      two: "Model: HALDE_001",
      three: "Wind: north",
      title: "The mountain sets the pace",
      left: "Wind",
      right: "Snow",
    },
    cta: {
      copy: "Roomy cuts to move in, matte fabrics that last, one orange mark so you can find each other.",
      title: "Cut for bad weather",
      button: "View the collection",
    },
    form: {
      title: "One letter per season.",
      copy: "New pieces, repairs and stories from the hills.",
      placeholder: "Your email",
      send: "Send",
      foot: "Four a year, not one more.",
    },
    footer: {
      nav: "Site map",
      follow: "Follow",
      place: "Workshop",
      address: ["HALDE workshop", "Somewhere in the Alps", "Fictional brand"],
      rights: "Concept project, fictional brand.",
      credit: "Adapted by",
    },
    nav: {
      home: "Home",
      shop: "Collection",
      story: "Story",
      contact: "Contact",
      root: "Menu",
      more: "Explore",
      gear: "Key pieces",
      piece: "Arête jacket",
      toggle: "Open or close the menu",
      switchLabel: "Passer en français",
    },
    story: {
      a: ["Three layers,", "One idea,", "Nothing spare."],
      b: ["Made for the slope,", "Worn everywhere."],
      title: "The story behind the third layer",
      c: ["The first for the skin,", "The second for warmth,", "The third for the wind."],
      ref: "[ HALDE / 0001 ]",
      one: "HALDE began with a descent cut short by rain. Too many clothes in the pack, none of them much use. We rebuilt the mountain wardrobe from scratch, with three layers that work together.",
      two: "We design few pieces and keep them for a long time. Straight cuts, colours taken from ice and rock, a touch of orange you can see from afar. A HALDE jacket should work on the summit and on the train platform.",
    },
    look: { one: "[ Lookbook 26/27 ]", two: "[ Drag to rotate ]" },
    contact: {
      title: "A question before you set off? Write to us.",
      a: "Advice and sizing",
      b: "Orders and repairs",
      copy: "New pieces and repair workshops, announced here first.",
      big: "Stay roped together",
    },
    unit: {
      name: "Arête jacket",
      color: "Colour",
      size: "Size",
      add: "Add to bag",
      save: "Save for later",
      specTitle: "Details",
      spec: [
        "A three-layer jacket with a matte feel, designed for rain, wind and wet snow. The hood adjusts with one hand and the collar reaches the nose.",
        "Seams are sealed, cuffs tighten over gloves and pockets stay within reach when wearing a harness. Straight cut, with enough room for a down jacket underneath.",
      ],
      shipTitle: "Delivery and returns",
      ship: [
        "This shop is a demonstration: no order is processed and nothing is shipped. In a real version, tracking would arrive by email when the parcel leaves.",
        "Returns would be accepted within 14 days for unworn items, and every jacket could come back to the workshop for repair.",
      ],
      related: "Wear it with",
    },
    shop: { title: "The winter collection", filters: "Filters" },
    tags: { All: "All", base: "Base layer", mid: "Insulation", shell: "Shell" },
    cart: {
      bag: "Bag",
      close: "Close",
      empty: "Your bag is empty",
      remove: "Remove",
      total: "Total",
      checkout: "Checkout",
      add: "Add to bag",
    },
  },
};

export const useMoney = () => {
  const lang = useLangStore((state) => state.lang);
  return (amount) => (lang === "fr" ? `${String(amount).replace(".", ",")} €` : `€${amount}`);
};

export const useT = () => dict[useLangStore((state) => state.lang)];
