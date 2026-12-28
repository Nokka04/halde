"use client";
import { usePathname } from "next/navigation";
import { remonterEnHaut } from "@/lib/defilement";
import { useMoney, useT } from "@/lib/i18n";
import { products } from "@/data/products";
import { usePanier } from "@/lib/panier";
import { Lien } from "./Rideau";
import styles from "./Vignette.module.css";

export const photoDe = (produit) => `/produits/produit_${products.indexOf(produit) + 1}.png`;

const FICHE = "/veste-arete";

export default function Vignette({ produit, differe = true }) {
  const t = useT();
  const prix = useMoney();
  const ajouter = usePanier((etat) => etat.ajouter);
  const page = usePathname();
  const image = photoDe(produit);

  return (
    <article className={styles.vignette}>
      <Lien href={FICHE} className={styles.photo} onClick={() => page === FICHE && remonterEnHaut()}>
        <img src={image} alt={produit.name} loading={differe ? "lazy" : "eager"} />
      </Lien>
      <div className={styles.infos}>
        <p className={`mono ${styles.ligne}`}>
          <span>{produit.name}</span>
          <span>{prix(produit.price)}</span>
        </p>
        <button className={`mono ${styles.bouton}`} onClick={() => ajouter({ ...produit, image })}>
          {t.cart.add}
        </button>
      </div>
    </article>
  );
}
