"use client";
import { useT } from "@/lib/i18n";
import Logo from "./Logo";
import { Glissement } from "./Texte";
import styles from "./BlocTexte.module.css";

export default function BlocTexte() {
  const t = useT().text;
  return (
    <section className={styles.section}>
      <div className={styles.contenu}>
        <div className={styles.gauche}>
          <Glissement balise="h2" className="titre3">
            {t.title}
          </Glissement>
          <Logo className={styles.logo} />
        </div>
        <div className={styles.droite}>
          <Glissement className="lecture">{t.one}</Glissement>
          <Glissement className="lecture">{t.two}</Glissement>
        </div>
      </div>
    </section>
  );
}
