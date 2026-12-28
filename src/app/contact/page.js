"use client";
import { useRef } from "react";
import { useT } from "@/lib/i18n";
import { gsap, useAnimation } from "@/lib/animation";
import Logo from "@/components/Logo";
import { Glissement, Scintillement } from "@/components/Texte";
import styles from "./contact.module.css";

export default function Contact() {
  const t = useT().contact;
  const portrait = useRef(null);
  const bloc = useRef(null);
  const dos = useRef(null);

  useAnimation(() => {
    gsap.fromTo(portrait.current, { y: 1000 }, { y: 100, duration: 0.75, delay: 0.75, ease: "power3.out" });
    gsap.fromTo(
      dos.current,
      { y: 0 },
      {
        y: "-20rem",
        ease: "none",
        scrollTrigger: { trigger: bloc.current, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
  });

  return (
    <>
      <section className={styles.ouverture}>
        <div className={`contenu ${styles.colonnes}`}>
          <div className={styles.textes}>
            <Glissement balise="h1" className="titre3" delai={0.75}>
              {t.title}
            </Glissement>
            <div className={styles.adresses}>
              <div>
                <Glissement className={`lecture ${styles.intitule}`} delai={0.9}>
                  {t.a}
                </Glissement>
                <Glissement className="titre4" delai={1}>
                  bonjour@halde.example
                </Glissement>
              </div>
              <div>
                <Glissement className={`lecture ${styles.intitule}`} delai={1.1}>
                  {t.b}
                </Glissement>
                <Glissement className="titre4" delai={1.2}>
                  atelier@halde.example
                </Glissement>
              </div>
            </div>
          </div>
          <div className={styles.droite}>
            <div ref={portrait} className={styles.portrait}>
              <img src="/contact/portrait.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      <section ref={bloc} className={styles.bloc}>
        <div className={styles.interieur}>
          <div className={styles.centre}>
            <Logo className={styles.logo} />
            <Scintillement className={`mono ${styles.copie}`}>{t.copy}</Scintillement>
            <Glissement balise="h2" className="titre1">
              {t.big}
            </Glissement>
            <div ref={dos} className={styles.dos}>
              <img src="/contact/dos.jpg" alt="" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
