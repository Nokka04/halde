"use client";
import { useRef } from "react";
import { useT } from "@/lib/i18n";
import { gsap, useAnimation } from "@/lib/animation";
import { Glissement, Scintillement } from "@/components/Texte";
import styles from "./Bandeau.module.css";

export default function Bandeau() {
  const t = useT().marquee;
  const section = useRef(null);
  const ligneUn = useRef(null);
  const ligneDeux = useRef(null);

  useAnimation(() => {
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: section.current, start: "top bottom", end: "150% top", scrub: true },
      })
      .fromTo(ligneUn.current, { x: "50vw" }, { x: "-50vw" }, 0)
      .fromTo(ligneDeux.current, { x: "-50vw" }, { x: "50vw" }, 0);
  });

  return (
    <section ref={section} className={styles.section}>
      <div className={styles.lignes}>
        <p ref={ligneUn} className={`titre1 ${styles.ligne}`}>
          {t.one}
        </p>
        <p ref={ligneDeux} className={`titre1 ${styles.ligne}`}>
          {t.two}
        </p>
      </div>
      <div className={styles.carte}>
        <div className={styles.entete}>
          <Scintillement className="mono">{t.tag}</Scintillement>
          <Glissement balise="h2" className={`titre4 ${styles.titre}`}>
            {t.title}
          </Glissement>
        </div>
        <div className={styles.image}>
          <img src="/accueil/dos.png" alt="" loading="lazy" />
        </div>
        <p className={`titre5 ${styles.marque}`}>Halde</p>
      </div>
    </section>
  );
}
