"use client";
import { useRef } from "react";
import { useT } from "@/lib/i18n";
import { gsap, useAnimation } from "@/lib/animation";
import { Scintillement } from "@/components/Texte";
import styles from "./PortraitEmboite.module.css";

const SILHOUETTES = [0.9, 0.7, 0.5, 0.3, 0.1, -0.1];

// Une vignette grandit entre deux mots jusqu'à remplir l'écran ; les silhouettes
// emboîtées qu'elle contient se rejoignent en un seul portrait.
export default function PortraitEmboite() {
  const t = useT().peel;
  const piste = useRef(null);
  const cadre = useRef(null);
  const gauche = useRef(null);
  const droite = useRef(null);

  useAnimation(() => {
    const q = gsap.utils.selector(cadre);
    const mots = q("[data-mot]");
    const part = 0.3 / mots.length;

    gsap
      .timeline({
        defaults: { ease: "none", duration: 0.9, force3D: false },
        scrollTrigger: { trigger: piste.current, start: "top top", end: "bottom bottom", scrub: true },
      })
      .fromTo(cadre.current, { scale: 0 }, { scale: 1, duration: 1 }, 0)
      .fromTo(cadre.current, { borderRadius: "3rem" }, { borderRadius: "0rem", duration: 0.65 }, 0.25)
      .fromTo(q("[data-silhouette]"), { scale: (i) => SILHOUETTES[i] }, { scale: 1 }, 0)
      .fromTo(gauche.current, { x: 0 }, { x: "-55vw" }, 0)
      .fromTo(droite.current, { x: 0 }, { x: "55vw" }, 0)
      .fromTo(mots, { opacity: 0 }, { opacity: 1, duration: part, stagger: part }, 0.6);
  });

  return (
    <div ref={piste} className={styles.piste}>
      <section className={styles.section}>
        <div ref={cadre} className={styles.cadre}>
          <img src="/accueil/emboite.jpg" alt="" />
          {SILHOUETTES.map((echelle) => (
            <img key={echelle} src="/accueil/emboite.jpg" alt="" className={styles.silhouette} data-silhouette="" />
          ))}
          <h2 className={`titre1 ${styles.titre}`}>
            {t.title.split(" ").flatMap((mot, i) => [
              i > 0 && " ",
              <span key={i} data-mot="">
                {mot}
              </span>,
            ])}
          </h2>
        </div>
        <div className={styles.mots}>
          <p ref={gauche} className="titre1">
            {t.left}
          </p>
          <p ref={droite} className="titre1">
            {t.right}
          </p>
        </div>
        <div className="legende legendeHaut">
          <Scintillement className="mono">{t.one}</Scintillement>
          <Scintillement className="mono">{t.two}</Scintillement>
        </div>
        <div className="legende legendeBas">
          <Scintillement className="mono">{t.three}</Scintillement>
        </div>
      </section>
    </div>
  );
}
