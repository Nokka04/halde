"use client";
import { Fragment, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLangStore, useT } from "@/lib/i18n";
import { useAvantAffichage } from "@/lib/animation";
import { useDefilementDoux } from "@/lib/defilement";
import { Rideau } from "./Rideau";
import Menu from "./Menu";
import Sac from "./Sac";
import Courrier from "./Courrier";
import PiedDePage from "./PiedDePage";
import Prechargement from "./Prechargement";

export default function Coquille({ children }) {
  const { lang, setLang } = useLangStore();
  const t = useT();
  const page = usePathname();

  useDefilementDoux();

  useAvantAffichage(() => {
    if (localStorage.getItem("halde-lang") === "en") setLang("en");
  }, [setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // La clé recrée tout le contenu au changement de langue : les textes rejouent leur apparition.
  return (
    <Rideau>
      <title>{t.meta.title}</title>
      <meta name="description" content={t.meta.description} />
      <Fragment key={lang}>
        <Menu />
        <main>{children}</main>
        {page !== "/lookbook" && (
          <>
            <Courrier />
            <PiedDePage />
          </>
        )}
      </Fragment>
      <Sac />
      <Prechargement />
    </Rideau>
  );
}
