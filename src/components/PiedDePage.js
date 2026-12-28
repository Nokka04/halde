"use client";
import { useT } from "@/lib/i18n";
import { CREDIT_NAME, PORTFOLIO_URL } from "@/lib/credit";
import { Lien } from "./Rideau";
import styles from "./PiedDePage.module.css";

export default function PiedDePage() {
  const t = useT();
  const plan = [
    [t.nav.home, "/"],
    [t.nav.shop, "/collection"],
    [t.nav.story, "/histoire"],
    [t.nav.contact, "/contact"],
    ["Lookbook", "/lookbook"],
  ];

  return (
    <footer className={styles.pied}>
      <div className={styles.contenu}>
        <div className={styles.colonnes}>
          <div>
            <p className={`lecture lecturePied ${styles.intitule}`}>{t.footer.nav}</p>
            <ul className={`mono ${styles.liste}`}>
              {plan.map(([texte, adresse]) => (
                <li key={adresse}>
                  <Lien href={adresse}>{texte}</Lien>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={`lecture lecturePied ${styles.intitule}`}>{t.footer.follow}</p>
            <ul className={`mono ${styles.liste}`}>
              {["Instagram", "YouTube"].map((nom) => (
                <li key={nom}>
                  <a href={PORTFOLIO_URL || "#"} target="_blank" rel="noreferrer">
                    {nom}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={`lecture lecturePied ${styles.intitule}`}>{t.footer.place}</p>
            <ul className={`mono ${styles.liste}`}>
              {t.footer.address.map((ligne) => (
                <li key={ligne}>{ligne}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.mentions}>
          <p className="titre5">Halde</p>
          <p className={`lecture lecturePied ${styles.droits}`}>©2026 {t.footer.rights}</p>
          <p className="lecture lecturePied">
            {t.footer.credit}{" "}
            {PORTFOLIO_URL ? (
              <a href={PORTFOLIO_URL} target="_blank" rel="noreferrer">
                {CREDIT_NAME}
              </a>
            ) : (
              CREDIT_NAME
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
