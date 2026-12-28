"use client";
import { useRef } from "react";
import { useT } from "@/lib/i18n";
import { gsap, useAnimation } from "@/lib/animation";
import { Glissement, Scintillement } from "@/components/Texte";
import { Lien } from "@/components/Rideau";
import styles from "./Appel.module.css";

export default function Appel() {
  const t = useT().cta;
  const section = useRef(null);
  const gauche = useRef(null);
  const droite = useRef(null);

  useAnimation(() => {
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: section.current, start: "top bottom", end: "bottom top", scrub: true },
      })
      .fromTo(gauche.current, { y: "20rem" }, { y: "-10rem" }, 0)
      .fromTo(droite.current, { y: 0 }, { y: "-30rem" }, 0);
  });

  return (
    <section ref={section} className={styles.section}>
      <div className="contenu">
        <div className={styles.colonnes}>
          <div className={styles.cote}>
            <div ref={gauche} className={styles.petite}>
              <img src="/accueil/appel_1.jpg" alt="" loading="lazy" />
            </div>
            <Glissement className={`lecture ${styles.texte}`}>{t.copy}</Glissement>
          </div>
          <div className={styles.centre}>
            <Glissement balise="h2" className={`titre3 ${styles.titre}`}>
              {t.title}
            </Glissement>
            <div className={styles.grande}>
              <img src="/accueil/appel_2.jpg" alt="" loading="lazy" />
            </div>
          </div>
          <div className={`${styles.cote} ${styles.bas}`}>
            <div ref={droite} className={styles.petite}>
              <img src="/accueil/appel_3.jpg" alt="" loading="lazy" />
            </div>
          </div>
        </div>
        <Lien href="/collection" className={`mono monoBouton ${styles.bouton}`}>
          <Scintillement balise="span">{t.button}</Scintillement>
        </Lien>
      </div>
    </section>
  );
}
