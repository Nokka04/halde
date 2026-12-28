"use client";
import { useT } from "@/lib/i18n";
import Logo from "@/components/Logo";
import { Glissement, Scintillement } from "@/components/Texte";
import styles from "./Presentation.module.css";

export default function Presentation() {
  const t = useT().home;
  return (
    <section className={styles.section}>
      <div className="contenu">
        <div className={styles.colonne}>
          <Scintillement className="mono">{t.aboutTag}</Scintillement>
          <Glissement balise="h2" className={`titre3 ${styles.titre}`}>
            {t.aboutTitle}
          </Glissement>
          <Logo className={styles.logo} />
        </div>
      </div>
      <div className={`legende legendeBas ${styles.bas}`}>
        <Scintillement className="mono">{t.aboutFoot}</Scintillement>
      </div>
    </section>
  );
}
