"use client";
import { useT } from "@/lib/i18n";
import Selection from "@/components/Selection";
import { Glissement } from "@/components/Texte";
import styles from "./veste.module.css";

function Moities({ titre, paragraphes, photo, inverse }) {
  return (
    <section className={`${styles.moities} ${inverse ? styles.inverse : ""}`}>
      <div className={styles.texte}>
        <div>
          <Glissement balise="h2" className="titre4">
            {titre}
          </Glissement>
          <Glissement balise="div" className="lecture lectureGrande" groupe>
            {paragraphes.map((paragraphe) => (
              <p key={paragraphe}>{paragraphe}</p>
            ))}
          </Glissement>
        </div>
      </div>
      <div className={styles.image}>
        <img src={photo} alt="" loading="lazy" />
      </div>
    </section>
  );
}

export default function Details() {
  const t = useT().unit;
  return (
    <>
      <Moities titre={t.specTitle} paragraphes={t.spec} photo="/veste/photo_03.jpg" />
      <Moities titre={t.shipTitle} paragraphes={t.ship} photo="/veste/photo_04.jpg" inverse />
      <section className={styles.associes}>
        <h2 className="titre3">{t.related}</h2>
        <div className="contenu">
          <Selection />
        </div>
      </section>
    </>
  );
}
