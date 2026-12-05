import SuperpositionCard from "@/components/SuperpositionCard";
import OrderFlowCard from "@/components/OrderFlowCard";
import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { PitchPreview, FaultCard } from "@/components/ProjectPreviews";
import Playground from "@/components/playground/Playground";
import Desk from "@/components/Desk";
import { origin, url } from "@/lib/site";
import p from "@/content/profile.json";
export const metadata: Metadata = { alternates: { canonical: origin + "/" } };
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: p.name,
            url: origin,
            sameAs: [p.github, p.linkedin, p.medium],
          }),
        }}
      />
      <div className="pageKicker">
        <span>
          <i />
          Personal portfolio
        </span>
        <a href="#playground">Explore the Playground</a>
      </div>
      <div className="heroGrid">
        <Hero />
        <PitchPreview />
        <FaultCard />
      </div>
      <OrderFlowCard />
      <SuperpositionCard />
      <Playground />
      <Desk />
      <div className="homeFoot">
        <span>Explore the full portfolio</span>
        <a href={url("/projects/")}>Projects</a>
        <a href={url("/experience/")}>Experience</a>
        <a href={url("/research/")}>Research</a>
        <a href={url(p.resume)} download>
          Download résumé PDF
        </a>
      </div>
    </>
  );
}
