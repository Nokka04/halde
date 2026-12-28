"use client";
import { createContext, useContext, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { gsap, mouvementReduit, useAvantAffichage } from "@/lib/animation";
import { remonterEnHaut } from "@/lib/defilement";
import styles from "./Rideau.module.css";

const Navigation = createContext(() => {});

// Dix bandes couvrent l'écran avant le changement de page, puis le découvrent.
export function Rideau({ children }) {
  const router = useRouter();
  const page = usePathname();
  const rideau = useRef(null);
  const enCours = useRef(false);
  const animation = useRef(null);

  const bandes = () => rideau.current.children;

  const aller = (adresse) => {
    if (enCours.current) return;
    enCours.current = true;
    const partir = () => router.push(adresse);
    animation.current = mouvementReduit()
      ? gsap.fromTo(bandes(), { scaleX: 1, opacity: 0 }, { opacity: 1, duration: 0.2, onComplete: partir })
      : gsap.fromTo(
          bandes(),
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.5, ease: "power3.out", stagger: { amount: 0.3 }, onComplete: partir }
        );
  };

  // Un rechargement repart toujours du haut.
  useEffect(() => {
    window.addEventListener("beforeunload", remonterEnHaut);
    return () => window.removeEventListener("beforeunload", remonterEnHaut);
  }, []);

  // Sans rideau, c'est un retour arrière : le navigateur rétablit la position.
  useAvantAffichage(() => {
    if (!enCours.current) return;
    remonterEnHaut();
    enCours.current = false;
    animation.current = mouvementReduit()
      ? gsap.to(bandes(), { opacity: 0, duration: 0.2, onComplete: () => gsap.set(bandes(), { scaleX: 0, opacity: 1 }) })
      : gsap.fromTo(
          bandes(),
          { scaleX: 1, transformOrigin: "right center" },
          { scaleX: 0, duration: 0.5, delay: 0.5, ease: "power3.out", stagger: { amount: 0.3 }, immediateRender: true }
        );
  }, [page]);

  useEffect(() => () => animation.current?.kill(), []);

  return (
    <Navigation.Provider value={aller}>
      {children}
      <div ref={rideau} className={styles.rideau} aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className={styles.bande} style={{ left: `calc(${i * 10}% - 2.5px)` }} />
        ))}
      </div>
    </Navigation.Provider>
  );
}

// Lien interne : joue le rideau, sauf vers la page affichée ou un nouvel onglet.
export function Lien({ href, onClick, ...attributs }) {
  const aller = useContext(Navigation);
  const page = usePathname();

  const cliquer = (e) => {
    onClick?.(e);
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (href !== page) aller(href);
  };

  return <Link href={href} onClick={cliquer} {...attributs} />;
}
