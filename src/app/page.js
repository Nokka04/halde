import Accroche from "@/components/accueil/Accroche";
import Presentation from "@/components/accueil/Presentation";
import PiecesChoisies from "@/components/accueil/PiecesChoisies";
import Bandeau from "@/components/accueil/Bandeau";
import PortraitEmboite from "@/components/accueil/PortraitEmboite";
import Appel from "@/components/accueil/Appel";
import BlocTexte from "@/components/BlocTexte";

export default function Accueil() {
  return (
    <>
      <Accroche />
      <Presentation />
      <PiecesChoisies />
      <Bandeau />
      <BlocTexte />
      <PortraitEmboite />
      <Appel />
    </>
  );
}
