import { Code2, FileText, Mail } from "lucide-react";
import { ScholarSeal, Rotunda } from "./Brand";
import { url } from "@/lib/site";
import p from "@/content/profile.json";
export function Hero() {
  return (
    <section className="hero card">
      <div className="school">
        <ScholarSeal />
        <div>
          <strong>University of Virginia</strong>
          <span>Computer Science + Economics · 2029</span>
        </div>
      </div>
      <div className="hello">
        <h1>
          Hey, I’m
          <br />
          <em>Medhansh.</em>
        </h1>
        <p>
          I build software, explore AI, and like figuring out what happens under
          the hood. Off the keyboard, I’m usually on the cricket pitch.
        </p>
      </div>
      <Rotunda />
      <div className="socials">
        <a className="button primary" href={url("/resume/")}>
          <FileText />
          Résumé
        </a>
        <a className="button" href={p.github}>
          <Code2 />
          GitHub
        </a>
        <a className="button" href={p.linkedin}>
          <b className="in">in</b>LinkedIn
        </a>
        <a className="button" href={url("/contact/")}>
          <Mail />
          Contact
        </a>
      </div>
    </section>
  );
}
