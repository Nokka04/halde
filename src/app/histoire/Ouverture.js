"use client";
import { useT } from "@/lib/i18n";
import { Glissement, lignes, Scintillement } from "@/components/Texte";
import styles from "./histoire.module.css";

export default function Ouverture() {
  const t = useT().story;
  return (
    <section className={styles.ouverture}>
      <img src="/histoire/ouverture.jpg" alt="" className={styles.fond} />
      <div className={styles.blocs}>
        <Scintillement className={`mono ${styles.aDroite}`} delai={0.7}>
          {lignes(t.a)}
        </Scintillement>
        <Scintillement className="mono" delai={0.8}>
          {lignes(t.b)}
        </Scintillement>
        <div className={styles.bas}>
          <Glissement balise="h1" className={`titre1 ${styles.titre}`} delai={0.7}>
            {t.title}
          </Glissement>
          <div className={styles.rangee}>
            <Scintillement className="mono" delai={0.9}>
              {lignes(t.c)}
            </Scintillement>
            <Scintillement className="mono" delai={1}>
              {t.ref}
            </Scintillement>
          </div>
        </div>
      </div>
    </section>
  );
}
