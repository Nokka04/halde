"use client";
import { useEffect, useRef, useState } from "react";
import { useMoney, useT } from "@/lib/i18n";
import { bloquerDefilement, libererDefilement } from "@/lib/defilement";
import { usePanier } from "@/lib/panier";
import styles from "./Sac.module.css";

export default function Sac() {
  const t = useT();
  const prix = useMoney();
  const { articles, retirer } = usePanier();
  const [ouvert, setOuvert] = useState(false);
  const panneau = useRef(null);

  const nombre = articles.reduce((somme, a) => somme + a.quantite, 0);
  const total = articles.reduce((somme, a) => somme + a.price * a.quantite, 0);

  // Panneau ouvert : la page ne défile plus, Échap et un clic à côté le ferment.
  useEffect(() => {
    if (!ouvert) return;
    bloquerDefilement("sac");
    const auClavier = (e) => e.key === "Escape" && setOuvert(false);
    const auClic = (e) => document.contains(e.target) && !panneau.current.contains(e.target) && setOuvert(false);
    window.addEventListener("keydown", auClavier);
    document.addEventListener("click", auClic);
    return () => {
      libererDefilement("sac");
      window.removeEventListener("keydown", auClavier);
      document.removeEventListener("click", auClic);
    };
  }, [ouvert]);

  return (
    <>
      <button className={`mono ${styles.bouton}`} aria-expanded={ouvert} onClick={() => setOuvert(true)}>
        {t.cart.bag}
        {nombre > 0 && <span className={styles.compteur}>{nombre}</span>}
      </button>

      <aside
        ref={panneau}
        className={`${styles.panneau} ${ouvert ? styles.ouvert : ""}`}
        aria-label={t.cart.bag}
        inert={!ouvert}
        data-lenis-prevent=""
      >
        <header className={styles.entete}>
          <h2 className="titre2">{t.cart.bag}</h2>
          <button className="mono" onClick={() => setOuvert(false)}>
            {t.cart.close}
          </button>
        </header>

        {articles.length === 0 ? (
          <p className={`mono ${styles.vide}`}>{t.cart.empty}</p>
        ) : (
          <>
            <ul className={styles.liste}>
              {articles.map((a) => (
                <li key={a.name} className={styles.article}>
                  <div className={styles.photo}>
                    <img src={a.image} alt={a.name} />
                  </div>
                  <div className={`mono ${styles.details}`}>
                    <p>
                      {a.name}
                      {a.quantite > 1 && <span className={styles.quantite}>{a.quantite}</span>}
                    </p>
                    <p>{prix(a.price)}</p>
                    <button className={`mono ${styles.retirer}`} onClick={() => retirer(a.name)}>
                      {t.cart.remove}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <footer className={styles.pied}>
              <p className={`mono ${styles.total}`}>
                <span>{t.cart.total}</span>
                <span>{prix(Number.isInteger(total) ? total : total.toFixed(2))}</span>
              </p>
              <button className={`mono monoBouton ${styles.commander}`}>{t.cart.checkout}</button>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
