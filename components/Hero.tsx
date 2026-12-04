import Image from "next/image";
import { portrait } from "@/lib/portrait";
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
          <span>B.S. Computer Science · Expected 2029</span>
        </div>
      </div>
      <div className="hello">
        <h1>
          Hey, I’m
          <br />
          <em>Medhansh.</em>
        </h1>
        <p>
          I study computer science with an economics minor at UVA. My projects
          follow footballers through match footage and jobs through worker
          crashes. On the cricket pitch, I play and help organize Cricket for
          Cure.
        </p>
      </div>
      <div className={"heroStamp" + (portrait ? " portrait" : "")}>
        {portrait ? (
          <Image
            src={url(portrait.src)}
            width={160}
            height={175}
            alt={portrait.alt}
          />
        ) : (
          <>
            <Rotunda />
            <span>The Rotunda · UVA</span>
          </>
        )}
      </div>
      <div className="heroSignoff">
        <a className="internshipLink" href={url("/contact/")}>
          Summer 2027 internship inquiries
        </a>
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
      </div>
    </section>
  );
}
