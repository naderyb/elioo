import type { Metadata } from "next";
import CommunityHero from "@/components/CommunityHero";
import About from "@/components/About";
import Services from "@/components/Services";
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
        eyebrow="Mon approche"
        title="Des gens, pas des chiffres."
        quote="Une communauté, ce n’est pas un nombre d’abonnés. C’est des gens qui reviennent."
        credits={[
          ["Rôle", "Community manager"],
          ["Spécialité", "Contenu vidéo & Reels"],
          ["Plateformes", "Instagram, TikTok, YouTube"],
          ["Approche", "Régulière, humaine, mesurée"],
        ]}
        photo={null}
        photoAlt="Bilal Ait Sai, community manager"
      />
      <Services />
      <Contact
        title="Parlons de votre communauté."
        text="Gestion de comptes, stratégie de contenu, ou un premier échange pour voir si on s’entend."
        marquee="Bilal Ait Sai ✦ stratégie ✦ contenu ✦ communauté ✦ "
        subject="Community management"
      />
    </>
  );
}
