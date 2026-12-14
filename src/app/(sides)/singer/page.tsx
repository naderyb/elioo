import type { Metadata } from "next";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Music from "@/components/Music";
import Films from "@/components/Films";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Bilal Ait Sai — Chanteur",
  description:
    "Chanteur et réalisateur. Tout ce que je ne sais pas exprimer avec des mots finit généralement devant une caméra ou derrière un micro ^..^.",
};

export default function SingerPage() {
  return (
    <>
      <Hero />
      <About
        eyebrow="Qui est Bilal Ait Sai"
        paragraphs={[
          "Passionné par la vie et ses contradictions. Thérapeute non diplômé de mes amis, je comprends souvent les autres mieux que je ne sais m’expliquer moi-même. Chanteur par passion, cinéaste par curiosité.",
          "J’aime déconstruire les mélodies, explorer ma voix et voyager entre les sonorités de ma culture algérienne et kabyle et celles du reste du monde.",
          "Quant à mes courts-métrages, je filme des idées étranges, parfois absurdes, mais rarement dénuées de sens. J’adore les messages cachés. Pourquoi être évident quand on peut être intrigant\u00a0?",
        ]}
        credits={[]}
        photo="/bilal1.jpeg"
        photoAlt="Bilal Ait Sai"
        scrollSnap
      />
      <Music />
      <Films />
      <Contact
        title="Créons quelque chose de magnifique."
        text="Collaborations, concerts, projets de films, ou simplement un mot gentil."
        marquee="Bilal Ait Sai ✦ chanter ✦ écrire ✦ filmer ✦ "
        subject="Collaboration"
      />
    </>
  );
}
