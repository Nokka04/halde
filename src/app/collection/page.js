"use client";
import { useRef, useState } from "react";
import { useT } from "@/lib/i18n";
import { gsap, useAvantAffichage } from "@/lib/animation";
import { products } from "@/data/products";
import Vignette from "@/components/Vignette";
import { Glissement } from "@/components/Texte";
import styles from "./collection.module.css";

const CATEGORIES = ["All", "base", "mid", "shell"];
const COULEURS = [
  { cle: "Black", nom: "Nuit", hex: "#1b2329" },
  { cle: "Stone", nom: "Sable", hex: "#b7a68e" },
  { cle: "Ice", nom: "Glacier", hex: "#8fb4c4" },
  { cle: "Grey", nom: "Ardoise", hex: "#5b6b77" },
  { cle: "White", nom: "Neige", hex: "#f4f7f8" },
];

const filtrer = ({ categorie, couleur }) =>
  products.filter((p) => (categorie === "All" || p.tag === categorie) && (!couleur || p.color === couleur));

export default function Collection() {
  const t = useT();
  const [filtre, setFiltre] = useState({ categorie: "All", couleur: null });
  const [affiches, setAffiches] = useState(products);
  const [occupe, setOccupe] = useState(true);
  const grille = useRef(null);
  const animation = useRef(null);
  const premier = useRef(true);

  // Apparition des cartes, au premier affichage puis après chaque filtrage
  useAvantAffichage(() => {
    animation.current = gsap.fromTo(
      grille.current.children,
      { opacity: 0, scale: 0.5 },
      {
        opacity: 1,
        scale: 1,
        duration: premier.current ? 0.5 : 0.25,
        stagger: 0.05,
        ease: "power3.out",
        onComplete: () => setOccupe(false),
      }
    );
    return () => animation.current.kill();
  }, [affiches]);

  const changer = (nouveau) => {
    if (occupe) return;
    premier.current = false;
    setOccupe(true);
    setFiltre(nouveau);
    animation.current = gsap.to(grille.current.children, {
      opacity: 0,
      scale: 0.5,
      duration: 0.25,
      stagger: 0.05,
      ease: "power3.out",
      onComplete: () => setAffiches(filtrer(nouveau)),
    });
  };

  return (
    <>
      <section className={`contenu ${styles.entete}`}>
        <Glissement balise="h1" className={`titre1 ${styles.titre}`} delai={0.65}>
          {t.shop.title}
        </Glissement>
        <div className={styles.filet} />
        <div className={`lecture ${styles.filtres}`}>
          <p className={styles.intitule}>{t.shop.filters}</p>
          <div className={styles.categories}>
            {CATEGORIES.map((categorie) => (
              <button
                key={categorie}
                className={categorie === filtre.categorie ? styles.active : ""}
                aria-pressed={categorie === filtre.categorie}
                onClick={() => categorie !== filtre.categorie && changer({ ...filtre, categorie })}
              >
                {t.tags[categorie]}
              </button>
            ))}
          </div>
          <div className={styles.couleurs}>
            {COULEURS.map(({ cle, nom, hex }) => (
              <button
                key={cle}
                className={cle === filtre.couleur ? styles.choisie : ""}
                style={{ background: hex, cursor: occupe ? "not-allowed" : undefined }}
                aria-label={nom}
                aria-pressed={cle === filtre.couleur}
                onClick={() => changer({ ...filtre, couleur: cle === filtre.couleur ? null : cle })}
              />
            ))}
          </div>
        </div>
      </section>
      <section className={`contenu ${styles.liste}`}>
        <div ref={grille} className={styles.grille}>
          {affiches.map((produit) => (
            <div key={produit.name} className={styles.carte}>
              <Vignette produit={produit} differe={false} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
