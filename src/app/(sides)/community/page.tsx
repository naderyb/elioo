import type { Metadata } from "next";
import CommunityHero from "@/components/CommunityHero";
import About from "@/components/About";
import Services from "@/components/Services";
import Realisations from "@/components/Realisations";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Bilal Ait Sai — Community manager",
  description:
    "Community manager : stratégie de contenu, animation de communauté et vidéo pour les marques et les artistes.",
};

// PLACEHOLDER copy: replace with Bilal's real services and wording.
export default function CommunityPage() {
  return (
    <>
      <CommunityHero />
      <About
        eyebrow="Mes expertises"
        paragraphsAsList
        paragraphs={[
          "Concevoir des identités visuelles et accompagner les marques dans leur positionnement.",
          "Élaborer des stratégies marketing et des campagnes publicitaires.",
          "Imaginer des concepts créatifs et des directions artistiques.",
          "Organiser, coordonner et réaliser des shootings photo et vidéo.",
          "Produire des contenus audiovisuels, du concept au montage.",
          "Gérer les réseaux sociaux et développer des stratégies de contenu.",
        ]}
        credits={[]}
        photo="/bilal2.jpeg"
        photoAlt="Bilal Ait Sai, community manager"
        scrollSnap
      />
      <Services />
      <Realisations />
      <Contact
        title="Parlons de votre communauté."
        text="Gestion de comptes, stratégie de contenu, ou un premier échange pour voir si on s’entend."
        marquee="Bilal Ait Sai ✦ stratégie ✦ contenu ✦ communauté ✦ "
        subject="Community management"
      />
    </>
  );
}
