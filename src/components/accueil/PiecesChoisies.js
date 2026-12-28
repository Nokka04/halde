"use client";
import { useT } from "@/lib/i18n";
import { Glissement, lignes, Scintillement } from "@/components/Texte";
import { Lien } from "@/components/Rideau";
import Selection from "@/components/Selection";
import styles from "./PiecesChoisies.module.css";

export default function PiecesChoisies() {
  const t = useT().home;
  return (
    <section className={styles.section}>
      <div className="contenu">
        <div className={styles.entete}>
          <Scintillement className="mono">{t.featTag}</Scintillement>
          <Glissement balise="h2" className={`titre3 ${styles.titre}`}>
            {lignes(t.featTitle)}
          </Glissement>
        </div>
        <div className={styles.filet} />
        <div className={styles.etiquettes}>
          <Scintillement className="mono">{t.season}</Scintillement>
          <Lien href="/collection">
            <Scintillement className="mono">{t.featLink}</Scintillement>
          </Lien>
        </div>
        <Selection />
      </div>
    </section>
  );
}
