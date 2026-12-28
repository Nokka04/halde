import { Bebas_Neue, DM_Mono, Host_Grotesk } from "next/font/google";
import Coquille from "@/components/Coquille";
import "./globals.css";

const titre = Bebas_Neue({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--police-titre" });
const mono = DM_Mono({ weight: "500", subsets: ["latin", "latin-ext"], variable: "--police-mono" });
const lecture = Host_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--police-lecture" });

export const viewport = { themeColor: "#eef4f7" };

export default function Layout({ children }) {
  return (
    <html lang="fr" className={`${titre.variable} ${mono.variable} ${lecture.variable}`}>
      <body>
        <Coquille>{children}</Coquille>
      </body>
    </html>
  );
}
