"use client";
import { useT } from "@/lib/i18n";
import { Scintillement } from "@/components/Texte";
import Sphere from "./Sphere";
import styles from "./lookbook.module.css";

export default function Lookbook() {
  const t = useT().look;
  return (
    <section className={styles.section}>
      <Sphere />
      <div className={`legende legendeBas ${styles.legende}`}>
        <Scintillement className="mono" delai={0.65}>
          {t.one}
        </Scintillement>
        <Scintillement className={`mono ${styles.aide}`} delai={0.65}>
          {t.two}
        </Scintillement>
      </div>
    </section>
  );
}
