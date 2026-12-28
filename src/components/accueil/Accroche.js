"use client";
import { useRef, useState } from "react";
import { useT } from "@/lib/i18n";
import { gsap, mouvementReduit, useAnimation } from "@/lib/animation";
import { useIntro } from "@/lib/intro";
import { Glissement, Scintillement } from "@/components/Texte";
import Points from "./Points";
import styles from "./Accroche.module.css";

const DELAIS = {
  avecIntro: { titre: 5.5, portrait: 5.75, points: 6, legende: 7.5 },
  sansIntro: { titre: 0.65, portrait: 1, points: 1.125, legende: 0.65 },
};

export default function Accroche() {
  const t = useT().home;
  const [delais] = useState(() => {
    const sansIntro = useIntro.getState().finie || mouvementReduit();
    return DELAIS[sansIntro ? "sansIntro" : "avecIntro"];
  });
  const section = useRef(null);
  const titre = useRef(null);
  const portrait = useRef(null);

  useAnimation(() => {
    gsap.fromTo(
      portrait.current,
      { y: 1000 },
      { y: 0, duration: 0.75, delay: delais.portrait, ease: "power3.out" }
    );
    gsap.fromTo(
      titre.current,
      { y: 0 },
      {
        y: 150,
        ease: "none",
        scrollTrigger: { trigger: section.current, start: "top top", end: "bottom top", scrub: true },
      }
    );
  });

  return (
    <section ref={section} className={styles.section}>
      <Points delai={delais.points} />
      <div ref={titre} className={styles.titre}>
        <Glissement balise="h1" className="titre1" delai={delais.titre}>
          {t.title}
        </Glissement>
      </div>
      <div ref={portrait} className={styles.portrait}>
        <img src="/accueil/portrait.png" alt="" />
      </div>
      <div className="legende legendeBas">
        <Scintillement className="mono" delai={delais.legende}>
          {t.season}
        </Scintillement>
        <Scintillement className="mono" delai={delais.legende}>
          {t.line}
        </Scintillement>
      </div>
    </section>
  );
}
