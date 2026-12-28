"use client";
import { create } from "zustand";

// Le sac survit au changement de page et de langue, pas au rechargement.
export const usePanier = create((set) => ({
  articles: [],
  ajouter: ({ name, price, image }) =>
    set(({ articles }) => {
      const present = articles.some((a) => a.name === name);
      return {
        articles: present
          ? articles.map((a) => (a.name === name ? { ...a, quantite: a.quantite + 1 } : a))
          : [...articles, { name, price: Number(price), image, quantite: 1 }],
      };
    }),
  retirer: (name) => set(({ articles }) => ({ articles: articles.filter((a) => a.name !== name) })),
}));
