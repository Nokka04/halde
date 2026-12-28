import BlocTexte from "@/components/BlocTexte";
import Ouverture from "./Ouverture";
import Recit from "./Recit";
import Mur from "./Mur";

export default function Histoire() {
  return (
    <>
      <Ouverture />
      <Recit />
      <Mur />
      <BlocTexte />
    </>
  );
}
