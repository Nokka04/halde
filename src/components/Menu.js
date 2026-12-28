"use client";
import { useEffect, useRef, useState } from "react";
import { useLangStore, useT } from "@/lib/i18n";
import { gsap, SplitText, useAvantAffichage } from "@/lib/animation";
import { PORTFOLIO_URL } from "@/lib/credit";
import { Lien } from "./Rideau";
import styles from "./Menu.module.css";

const SIGNES = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
const RESEAUX = ["Twitter", "Instagram", "YouTube"];
const PIECES = ["01. Moraine", "02. Névé", "03. Vire", "04. Brume"];

// Chaque lettre défile au hasard quelques fois avant de se fixer.
function brouiller(tl, lettres, depart) {
  lettres.forEach((lettre, i) => {
    const vraie = lettre.textContent;
    const debut = depart + i * 0.03;
    const tours = gsap.utils.random(3, 8, 1);
    tl.set(lettre, { opacity: 1 }, debut);
    for (let n = 0; n < tours; n++) {
      tl.call(() => (lettre.textContent = gsap.utils.random([...SIGNES])), null, debut + n * 0.025);
    }
    tl.call(() => (lettre.textContent = vraie), null, debut + tours * 0.025);
  });
}

export default function Menu() {
  const t = useT();
  const { lang, setLang } = useLangStore();
  const racine = useRef(null);
  const panneau = useRef(null);
  const animation = useRef(null);
  const [ouvert, setOuvert] = useState(false);
  const [cachee, setCachee] = useState(false);

  // État courant, lisible depuis les écouteurs sans les recréer
  const etat = useRef({ ouvert: false, occupe: false });

  const outils = useRef(null);
  useAvantAffichage(() => {
    const q = gsap.utils.selector(panneau);
    const decoupe = SplitText.create(q("[data-brouille]"), { type: "chars", aria: "none" });
    gsap.set(decoupe.chars, { opacity: 0 });

    const jouer = (ouvrir, construire) => {
      if (etat.current.occupe || etat.current.ouvert === ouvrir) return;
      etat.current = { ouvert: ouvrir, occupe: true };
      setOuvert(ouvrir);
      animation.current = gsap.timeline({ onComplete: () => (etat.current.occupe = false) });
      construire(animation.current);
    };

    outils.current = {
      ouvrir: () =>
        jouer(true, (tl) => {
          const montee = { duration: 0.75, ease: "power4.out" };
          tl.to(panneau.current, { scaleY: 1, ...montee }, 0);
          tl.fromTo(q("[data-mot]"), { yPercent: 120 }, { yPercent: 0, stagger: 0.1, ...montee }, 0.25);
          for (const liste of q("[data-liste]")) {
            tl.fromTo(liste.children, { y: 50, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, ...montee }, 0.25);
          }
          for (const texte of q("[data-brouille]")) {
            brouiller(tl, decoupe.chars.filter((lettre) => texte.contains(lettre)), 0.25);
          }
          tl.set({}, {}, 1.2);
        }),
      fermer: () =>
        jouer(false, (tl) => {
          const descente = { duration: 0.3, ease: "power3.in", stagger: { each: 0.05, from: "end" } };
          tl.to(decoupe.chars, { opacity: 0, duration: 0.2 }, 0);
          for (const liste of q("[data-liste]")) tl.to(liste.children, { y: 50, opacity: 0, ...descente }, 0);
          tl.to(q("[data-mot]"), { yPercent: 120, ...descente }, 0);
          tl.to(panneau.current, { scaleY: 0, duration: 0.5, ease: "power3.inOut" }, 0.35);
        }),
    };

    return () => {
      animation.current?.kill();
      decoupe.revert();
      gsap.set([panneau.current, q("[data-mot]"), q("[data-liste] > *")], { clearProps: "all" });
      etat.current = { ouvert: false, occupe: false };
    };
  }, []);

  const fermer = () => outils.current.fermer();
  const basculer = () => (etat.current.ouvert ? fermer() : outils.current.ouvrir());

  // Au-dessus de 1000 px, la barre sort en descendant et revient en remontant.
  useEffect(() => {
    let precedent = window.scrollY;
    const defiler = () => {
      const y = window.scrollY;
      const descend = y > precedent;
      if (y === precedent) return;
      precedent = y;
      const masquer = descend && y > 100 && window.innerWidth >= 1000;
      setCachee(masquer);
      if (masquer) outils.current.fermer();
    };
    const auClavier = (e) => e.key === "Escape" && outils.current.fermer();
    const auClic = (e) => !racine.current.contains(e.target) && outils.current.fermer();

    window.addEventListener("scroll", defiler, { passive: true });
    window.addEventListener("keydown", auClavier);
    document.addEventListener("click", auClic);
    return () => {
      window.removeEventListener("scroll", defiler);
      window.removeEventListener("keydown", auClavier);
      document.removeEventListener("click", auClic);
    };
  }, []);

  // Le menu se referme sous le rideau de transition.
  const minuterie = useRef(null);
  useEffect(() => () => clearTimeout(minuterie.current), []);
  const suivre = () => {
    minuterie.current = setTimeout(fermer, 500);
  };

  const grands = [
    [t.nav.home, "/"],
    [t.nav.shop, "/collection"],
    [t.nav.story, "/histoire"],
  ];
  const petits = [
    ["Lookbook", "/lookbook"],
    [t.nav.contact, "/contact"],
    [t.nav.piece, "/veste-arete"],
  ];

  return (
    <nav ref={racine} className={`${styles.menu} ${cachee ? styles.cachee : ""}`}>
      <div className={styles.barre} onClick={basculer}>
        <p className={`titre5 ${styles.marque}`}>Halde</p>
        <button
          className={`mono ${styles.langues}`}
          aria-label={t.nav.switchLabel}
          onClick={(e) => {
            e.stopPropagation();
            setLang(lang === "fr" ? "en" : "fr");
          }}
        >
          <span className={lang === "fr" ? styles.active : ""}>FR</span>
          <span className={lang === "en" ? styles.active : ""}>EN</span>
        </button>
        <button
          className={`${styles.icone} ${ouvert ? styles.croix : ""}`}
          aria-label={t.nav.toggle}
          aria-expanded={ouvert}
        >
          <span />
          <span />
        </button>
      </div>

      <div ref={panneau} className={styles.panneau} inert={!ouvert}>
        <div className={styles.colonnes}>
          <div className={styles.principale}>
            <p className={`mono ${styles.intitule}`} data-brouille="">
              {t.nav.root}
            </p>
            <ul>
              {grands.map(([texte, adresse]) => (
                <li key={adresse} className={`titre4 ${styles.grand}`}>
                  <Lien href={adresse} onClick={suivre}>
                    <span className={styles.mot} data-mot="">
                      {texte}
                    </span>
                  </Lien>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.secondaire}>
            <div>
              <p className={`mono ${styles.intitule}`} data-brouille="">
                {t.nav.more}
              </p>
              <ul data-liste="">
                {petits.map(([texte, adresse]) => (
                  <li key={adresse} className={`mono ${styles.petit}`}>
                    <Lien href={adresse} onClick={suivre}>
                      {texte}
                    </Lien>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.phares}>
              <p className={`mono ${styles.intitule}`} data-brouille="">
                {t.nav.gear}
              </p>
              <ul data-liste="">
                {PIECES.map((texte) => (
                  <li key={texte} className={`mono ${styles.petit}`}>
                    <Lien href="/collection" onClick={suivre}>
                      {texte}
                    </Lien>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className={styles.reseaux}>
          {RESEAUX.map((nom) => (
            <a key={nom} href={PORTFOLIO_URL || "#"} target="_blank" rel="noreferrer" className="mono" data-brouille="">
              {nom}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
