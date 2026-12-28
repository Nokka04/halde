"use client";
import { useEffect, useRef } from "react";
import styles from "./Points.module.css";

const PAS = 5;
const TAILLE = 2;
const PERIODE = 5000;
const INTENSITES = [0.13, 0.13, 0.336, 0.336, 0.73, 0.804];
const ECLATS = [0.2, 0.2, 0.53, 0.53, 1, 1];

// Tapis de petits carrés qui scintillent, révélé en cercle depuis le centre.
// Seuls les points qui changent sont redessinés à chaque image.
export default function Points({ delai }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const depart = performance.now() + delai * 1000;
    let points = [];
    let image = 0;
    let minuterie;
    let visible = true;

    const preparer = () => {
      const densite = Math.min(window.devicePixelRatio || 1, 2);
      const largeur = canvas.offsetWidth;
      const hauteur = canvas.offsetHeight;
      canvas.width = Math.round(largeur * densite);
      canvas.height = Math.round(hauteur * densite);
      ctx.fillStyle = "#7d98a8";

      const pas = PAS * densite;
      const taille = TAILLE * densite;
      const decalage = Math.abs(Math.floor(((canvas.width % pas) - taille) / 2));
      const colonnes = Math.ceil(canvas.width / pas);
      const rangees = Math.ceil(canvas.height / pas);

      points = [];
      for (let r = 0; r < rangees; r++) {
        for (let c = 0; c < colonnes; c++) {
          const distance = Math.hypot(c - colonnes / 2, r - rangees / 2);
          points.push({
            x: decalage + c * pas,
            y: r * pas,
            taille,
            apparition: distance * 10 + Math.random() * 150,
            phase: Math.random() * PERIODE,
            niveau: 0,
            // Étape : -1 invisible, 0 éclat du départ, puis un numéro par période
            etape: -1,
          });
        }
      }
    };

    const dessiner = (maintenant) => {
      image = requestAnimationFrame(dessiner);
      const temps = maintenant - depart;
      if (temps < 0) return;

      for (const p of points) {
        const age = temps - p.apparition;
        if (age < 0) continue;
        const etape = age < 100 ? 0 : 1 + Math.floor((temps + p.phase) / PERIODE);
        if (etape === p.etape) continue;
        // L'éclat garde l'intensité tirée au départ ; chaque période en tire une autre.
        if (etape === 0 || p.etape !== 0) p.niveau = Math.floor(Math.random() * 6);
        p.etape = etape;
        ctx.clearRect(p.x, p.y, p.taille, p.taille);
        ctx.globalAlpha = (etape === 0 ? ECLATS : INTENSITES)[p.niveau];
        ctx.fillRect(p.x, p.y, p.taille, p.taille);
      }
    };

    // En pause hors écran ; le navigateur s'en charge quand l'onglet est masqué.
    const observateur = new IntersectionObserver(([entree]) => {
      if (entree.isIntersecting === visible) return;
      visible = entree.isIntersecting;
      cancelAnimationFrame(image);
      if (visible) image = requestAnimationFrame(dessiner);
    });

    const redimensionner = () => {
      clearTimeout(minuterie);
      minuterie = setTimeout(preparer, 100);
    };

    preparer();
    image = requestAnimationFrame(dessiner);
    observateur.observe(canvas);
    window.addEventListener("resize", redimensionner);
    return () => {
      cancelAnimationFrame(image);
      clearTimeout(minuterie);
      observateur.disconnect();
      window.removeEventListener("resize", redimensionner);
    };
  }, [delai]);

  return <canvas ref={ref} className={styles.points} aria-hidden="true" />;
}
