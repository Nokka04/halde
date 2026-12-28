"use client";
import { useEffect, useRef } from "react";
import { gsap, mouvementReduit, SplitText } from "@/lib/animation";

// Joue une apparition une seule fois : après un délai, ou au défilement.
function useApparition(animer, seuil, delai) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let contexte;
    let minuterie;
    let annule = false;
    let commence = false;
    let largeur = window.innerWidth;

    const jouer = () => {
      contexte = gsap.context(() => {
        const depart =
          delai === undefined
            ? { scrollTrigger: { trigger: el, start: `top ${seuil}%` } }
            : { delay: delai };
        animer(el, { ...depart, onStart: () => (commence = true) });
        el.removeAttribute("data-attente");
      });
    };

    // Une autre largeur change les lignes : le texte redevient normal,
    // et n'est redécoupé que s'il n'est pas encore apparu.
    const redimensionner = () => {
      if (!contexte || window.innerWidth === largeur) return;
      largeur = window.innerWidth;
      contexte.revert();
      if (!commence) jouer();
    };

    document.fonts.ready.then(() => {
      if (annule) return;
      if (mouvementReduit()) el.removeAttribute("data-attente");
      else minuterie = setTimeout(jouer, 100);
    });
    window.addEventListener("resize", redimensionner);

    return () => {
      annule = true;
      clearTimeout(minuterie);
      window.removeEventListener("resize", redimensionner);
      contexte?.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}

// Les lignes montent une à une, chacune dans son cache.
function glisser(el, reglages) {
  const blocs = el.dataset.groupe === undefined ? el : el.children;
  const decoupe = SplitText.create(blocs, { type: "lines", mask: "lines" });
  // Le cache dépasse vers le haut pour laisser voir les accents des capitales.
  gsap.set(blocs, { display: "flow-root" });
  gsap.set(decoupe.masks, { paddingTop: "0.18em", marginTop: "-0.18em" });
  gsap.set(decoupe.lines, { visibility: "hidden", willChange: "transform" });
  gsap
    .timeline(reglages)
    .set(decoupe.lines, { visibility: "visible", stagger: 0.1 }, 0)
    .fromTo(
      decoupe.lines,
      { yPercent: 100 },
      { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.1 },
      0
    );
}

// Les lettres s'allument dans un ordre au hasard.
function scintiller(el, reglages) {
  const decoupe = SplitText.create(el, { type: "words,chars" });
  gsap.set(decoupe.chars, { opacity: 0 });
  gsap.to(decoupe.chars, {
    opacity: 1,
    duration: 0.05,
    ease: "power2.inOut",
    stagger: { amount: 0.5, from: "random" },
    ...reglages,
  });
}

// "groupe" : plusieurs paragraphes dont les lignes s'enchaînent.
export function Glissement({ balise: Balise = "p", delai, groupe, children, ...attributs }) {
  const ref = useApparition(glisser, 80, delai);
  return (
    <Balise ref={ref} data-attente="" data-groupe={groupe ? "" : undefined} {...attributs}>
      {children}
    </Balise>
  );
}

export function Scintillement({ balise: Balise = "p", delai, children, ...attributs }) {
  const ref = useApparition(scintiller, 85, delai);
  return (
    <Balise ref={ref} data-attente="" {...attributs}>
      {children}
    </Balise>
  );
}

// Plusieurs lignes dans un même bloc.
export const lignes = (textes) => textes.flatMap((texte, i) => (i ? [<br key={i} />, texte] : [texte]));
