"use client";
import { useRef } from "react";
import { useMoney, useT } from "@/lib/i18n";
import { gsap, ScrollTrigger, useAnimation } from "@/lib/animation";
import { usePanier } from "@/lib/panier";
import { products } from "@/data/products";
import { photoDe } from "@/components/Vignette";
import styles from "./veste.module.css";

const PHOTOS = ["01", "02", "03", "04", "05"];
const veste = products[0];

export default function Fiche() {
  const t = useT().unit;
  const prix = useMoney();
  const ajouter = usePanier((etat) => etat.ajouter);
  const piste = useRef(null);
  const photos = useRef(null);
  const miniatures = useRef(null);

  useAnimation(() => {
    const images = photos.current.children;
    const minis = miniatures.current.children;
    let active = 0;
    gsap.set(minis[0], { scale: 1.25 });

    const tl = gsap.timeline({ defaults: { ease: "none", duration: 1, force3D: false } });
    for (let i = 1; i < images.length; i++) {
      tl.fromTo(images[i], { y: 0, yPercent: 100 }, { yPercent: 0 }, i - 1);
      tl.fromTo(images[i - 1], { scale: 1 }, { scale: 1.5 }, i - 1);
    }

    ScrollTrigger.create({
      trigger: piste.current,
      start: "top top",
      // Tant que la section reste collée (elle est plus haute que l'écran sur mobile).
      end: () => `+=${piste.current.offsetHeight - piste.current.firstChild.offsetHeight}`,
      animation: tl,
      scrub: true,
      // La miniature active change au milieu de chaque passage.
      onUpdate: ({ progress }) => {
        const suivante = Math.round(progress * (images.length - 1));
        if (suivante === active) return;
        active = suivante;
        [...minis].forEach((mini, i) =>
          gsap.to(mini, { scale: i === active ? 1.25 : i < active ? 0 : 1, duration: 0.3, ease: "power2.out" })
        );
      },
    });
  });

  return (
    <div ref={piste} className={styles.piste}>
      <section className={styles.fiche}>
        <div className={styles.visuel}>
          <div ref={photos}>
            {PHOTOS.map((numero) => (
              <div key={numero} className={styles.photo}>
                <img src={`/veste/photo_${numero}.jpg`} alt={numero === "01" ? t.name : ""} />
              </div>
            ))}
          </div>
          <div ref={miniatures} className={styles.miniatures} aria-hidden="true">
            {PHOTOS.map((numero) => (
              <div key={numero}>
                <img src={`/veste/mini_${numero}.jpg`} alt="" />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.infos}>
          <div>
            <h1 className={`titre3 ${styles.nom}`}>
              <span>{t.name}</span>
              <span>{prix(veste.price)}</span>
            </h1>
            <div className={styles.filet} />
          </div>
          <div>
            <p className="mono monoMoyen">{t.color}</p>
            <div className={styles.anneau} />
          </div>
          <div>
            <p className="mono monoMoyen">{t.size}</p>
            <p className={`mono monoMoyen ${styles.tailles}`}>
              {veste.sizes.map((taille) => (
                <span key={taille}>[ {taille} ]</span>
              ))}
            </p>
          </div>
          <div className={styles.boutons}>
            <button className="mono monoBouton" onClick={() => ajouter({ ...veste, image: photoDe(veste) })}>
              {t.add}
            </button>
            <button className="mono monoBouton">{t.save}</button>
          </div>
        </div>
      </section>
    </div>
  );
}
