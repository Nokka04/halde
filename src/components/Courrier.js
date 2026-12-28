"use client";
import { useT } from "@/lib/i18n";
import styles from "./Courrier.module.css";

export default function Courrier() {
  const t = useT();
  return (
    <section className={styles.section}>
      <div className={styles.bandeau}>
        <p className={`titre1 ${styles.marque}`} aria-hidden="true">
          Halde
        </p>
        <img src="/courrier/equipe.png" alt="" loading="lazy" />
      </div>
      <form className={styles.carte} onSubmit={(e) => e.preventDefault()}>
        <h2 className={`titre4 ${styles.titre}`}>{t.form.title}</h2>
        <div className={styles.texte}>
          <p className="lecture">{t.form.copy}</p>
        </div>
        <input
          className={styles.champ}
          type="email"
          name="email"
          placeholder={t.form.placeholder}
          aria-label={t.form.placeholder}
          autoComplete="off"
        />
        <button type="button" className={styles.envoi} aria-label={t.form.send}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 7h11v11M17 7L5.7 18.3" />
          </svg>
        </button>
        <div className={styles.note}>
          <p className="lecture lecturePetite">{t.form.foot}</p>
        </div>
      </form>
    </section>
  );
}
