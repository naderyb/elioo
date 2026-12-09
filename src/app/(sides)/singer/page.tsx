import type { Metadata } from "next";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Music from "@/components/Music";
import Films from "@/components/Films";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "elioo — Chanteur",
  description:
    "Chanteur et réalisateur. Musique et cinéma, créés avec lenteur.",
};

export default function SingerPage() {
  return (
    <>
      <Hero />
      <About
        eyebrow="Qui est elioo"
        title="Une voix, une caméra."
        quote="J’écris les chansons que j’ai besoin d’entendre, et je filme les moments que j’ai peur d’oublier."
        credits={[
          ["Voix", "Bilal Ait Sai"],
          ["Caméra", "elioo"],
          ["Format", "Reprises & courts-métrages"],
          ["Fabriqué", "Lentement, exprès"],
        ]}
        photo={null}
        photoAlt="Bilal Ait Sai"
      />
      <Music />
      <Films />
      <Contact
        title="Créons quelque chose de magnifique."
        text="Collaborations, concerts, projets de films, ou simplement un mot gentil."
        marquee="elioo ✦ chanter ✦ écrire ✦ filmer ✦ "
        subject="Collaboration"
      />
    </>
  );
}
