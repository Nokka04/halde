"use client";
import { useT } from "@/lib/i18n";
import Logo from "@/components/Logo";
import { Glissement } from "@/components/Texte";
import styles from "./histoire.module.css";

export default function Recit() {
  const t = useT().story;
  return (
    <section className={styles.recit}>
      <div className="contenu">
        <Logo className={styles.logo} />
        <div className={styles.paragraphes}>
          <Glissement className="titre4">{t.one}</Glissement>
          <Glissement className="titre4">{t.two}</Glissement>
        </div>
      </div>
    </section>
  );
}
