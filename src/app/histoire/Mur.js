"use client";
import { useRef } from "react";
import { gsap, useAnimation } from "@/lib/animation";
import styles from "./histoire.module.css";

const COLONNES = [
  ["03", "06", "09"],
  ["01", "04", "07"],
  ["02", "05", "08"],
  ["03", "06", "09"],
  ["01", "04", "07"],
];

// Mur d'images fixe derrière la page. Un vide de 6 écrans le laisse voir,
// pendant qu'il grossit jusqu'à ce que l'image centrale remplisse l'écran.
export default function Mur() {
  const vide = useRef(null);
  const mur = useRef(null);

  useAnimation(() => {
    const q = gsap.utils.selector(mur);
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: vide.current,
          start: "top bottom",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      .fromTo(mur.current, { scale: 1 }, { scale: () => (window.innerWidth < 900 ? 5 : 3.65) }, 0)
      .fromTo(q("[data-voisine]"), { y: 0 }, { y: 300 }, 0)
      .fromTo(q("[data-centre]"), { scale: 2 }, { scale: 1.15 }, 0);
  });

  return (
    <>
      <div className={styles.galerie} aria-hidden="true">
        <div ref={mur} className={styles.mur}>
          {COLONNES.map((images, c) => (
            <div key={c} className={styles.colonne} data-voisine={c === 2 ? undefined : ""}>
              {images.map((numero) => (
                <div key={numero} className={styles.image}>
                  <img src={`/histoire/mur/${numero}.jpg`} alt="" data-centre={numero === "05" ? "" : undefined} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div ref={vide} className={styles.vide} />
    </>
  );
}
