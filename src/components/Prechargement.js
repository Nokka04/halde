"use client";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap, mouvementReduit, useAvantAffichage } from "@/lib/animation";
import { bloquerDefilement, libererDefilement } from "@/lib/defilement";
import { useIntro } from "@/lib/intro";
import styles from "./Prechargement.module.css";

const terminer = () => useIntro.setState({ finie: true });

export default function Prechargement() {
  const page = usePathname();
  const finie = useIntro((etat) => etat.finie);
  return page === "/" && !finie ? <Ouverture /> : null;
}

function Ouverture() {
  const racine = useRef(null);

  useAvantAffichage(() => {
    if (mouvementReduit()) {
      terminer();
      return;
    }
    let contexte;
    let annule = false;
    bloquerDefilement("intro");

    document.fonts.ready.then(() => {
      if (annule) return;
      contexte = gsap.context((self) => {
        const q = self.selector;
        const lettres = { duration: 1, ease: "power4.out", stagger: 0.05 };
        const tl = gsap.timeline({ onComplete: terminer });

        tl.set(q("[data-mot]"), { visibility: "visible" }, 0.5);
        tl.fromTo(q("[data-lettre]"), { xPercent: 110 }, { xPercent: 0, ...lettres }, 0.5);

        let niveau = 0;
        for (let i = 0; i < 5; i++) {
          niveau = i === 4 ? 1 : Math.min(0.9, niveau + gsap.utils.random(0.1, 0.4));
          tl.to(q("[data-jauge]"), { scaleX: niveau, duration: 0.95, ease: "power2.out" }, 0.5 + i * 0.95);
        }

        tl.to(q("[data-lettre]"), { xPercent: -110, ...lettres }, 4.75);
        tl.set(q("[data-barre]"), { backgroundColor: "#fff" }, 5.25);
        tl.to(q("[data-barre]"), { opacity: 0, duration: 0.5, ease: "power3.out" }, 5.45);
        tl.to(
          q("[data-fenetre]"),
          { scale: window.innerWidth < 1000 ? 25 : 15, duration: 1.25, ease: "power3.out" },
          5.45
        );
        tl.call(() => libererDefilement("intro"), null, 6.7);
        tl.set({}, {}, 6.8);
      }, racine.current);
    });

    return () => {
      annule = true;
      contexte?.revert();
      libererDefilement("intro");
    };
  }, []);

  return (
    <div ref={racine} className={styles.prechargement}>
      <div className={styles.barre} data-barre="">
        <div className={styles.jauge} data-jauge="" />
        <p className={styles.mot} data-mot="" aria-label="Halde">
          {[..."Halde"].map((lettre) => (
            <span key={lettre} className={styles.cache} aria-hidden="true">
              <span data-lettre="">{lettre}</span>
            </span>
          ))}
        </p>
      </div>
      <div className={styles.fenetre} data-fenetre="" />
    </div>
  );
}
