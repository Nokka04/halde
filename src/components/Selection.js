"use client";
import { useState } from "react";
import { products } from "@/data/products";
import { gsap, useAvantAffichage } from "@/lib/animation";
import Vignette from "./Vignette";
import styles from "./Selection.module.css";

// Quatre produits tirés au hasard à chaque affichage.
export default function Selection() {
  const [choix, setChoix] = useState(products.slice(0, 4));

  useAvantAffichage(() => {
    setChoix(gsap.utils.shuffle([...products]).slice(0, 4));
  }, []);

  return (
    <div className={styles.grille}>
      {choix.map((produit) => (
        <Vignette key={produit.name} produit={produit} />
      ))}
    </div>
  );
}
