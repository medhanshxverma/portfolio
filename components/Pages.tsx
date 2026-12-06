import SuperpositionCard from "@/components/SuperpositionCard";
import OrderFlowCard from "@/components/OrderFlowCard";
import briefs from "@/content/case-briefs.json";
import Image from "next/image";
import { FileDown, Code2, BookOpen } from "lucide-react";
import { origin, url } from "@/lib/site";
import p from "@/content/profile.json";
import pitch from "@/content/pitch.json";
import fault from "@/content/fault.json";
import { notes } from "@/lib/notes";
import { Calculator, PrintButton } from "./Calculator";
import { FaultCard, PitchPreview } from "./ProjectPreviews";
function Intro({
  kicker,
  title,
  desc,
  children,
}: {
  kicker: string;
  title: string;
  desc?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="articleIntro">
      <div className="crumb">
        <a href={url("/")}>Home</a> / {kicker}
      </div>
      <h1>{title}</h1>
      {desc && <p>{desc}</p>}
      {children && <div className="linkRow">{children}</div>}
    </header>
  );
}
function Chips({ items }: { items: string[] }) {
  return (
    <div className="chips">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
function PdfLink() {
  return (
    <a className="button primary" href={url(p.resume)} download>
      <FileDown />
      Download résumé PDF
    </a>
  );
}
function WorkNav() {
  return (
    <nav className="workNav" aria-label="Work sections">
      <a href={url("/projects/")}>Selected projects</a>
      <a href={url("/experience/")}>Experience</a>
      <a href={url("/research/")}>Research</a>
      <a href={url("/resume/")}>Résumé</a>
    </nav>
  );
}
function School() {
  return (
    <div className="sheet" id="education">
      <h2>Education</h2>
      {p.education.map((e) => (
        <section key={e.name}>
          <span className="infoTag">{e.period}</span>
          <h3>{e.name}</h3>
          <p>{e.degree}</p>
          <p>{e.detail}</p>
        </section>
      ))}
    </div>
  );
}
function Community() {
  return (
    <div className="sheet" id="community">
      <h2>Leadership & community</h2>
      {p.leadership.map((l) => (
        <section
          key={l.organization}
          id={l.organization === "Cricket for Cure" ? "cricket" : undefined}
        >
          <span className="infoTag">{l.period}</span>
          <h3>{l.organization}</h3>
          <strong>{l.role}</strong>
          <p>{l.summary}</p>
        </section>
      ))}
    </div>
  );
}
function Awards() {
  return (
    <div className="sheet" id="achievements">
      <h2>Selected achievements</h2>
      <ul>
        {p.awards.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </div>
  );
}
function SkillList() {
  return (
    <div className="sheet" id="skills">
      <h2>Tools in context</h2>
      {p.skills.map((s) => (
        <details key={s.name}>
          <summary>{s.name}</summary>
          <p>{s.context}</p>
        </details>
      ))}
    </div>
  );
}
export function About() {
  return (
    <>
      <Intro kicker="About" title="Off the keyboard." desc={p.intro} />
      <div className="innerLayout">
        <div>
          <School />
          <Community />
          <Awards />
          <SkillList />
        </div>
        <aside className="sideSheet">
          <div className="eyebrow">Cricket notebook</div>
          <h2>The run chase</h2>
          <p>What scoring rate does the batting side need to win?</p>
          <Calculator />
          <a href={url("/notes/")}>Read Cricket to Code</a>
        </aside>
      </div>
    </>
  );
}
export function Experience() {
  return (
    <>
      <Intro
        kicker="Work / Experience"
        title="Experience."
        desc="Applied research, workforce analytics and software engineering across three internships."
      />
      <WorkNav />
      <div className="innerLayout">
        <div>
          {p.experience.map((e) => (
            <article className="sheet" key={e.organization} id={e.id}>
              <span className="infoTag">{e.period}</span>
              <h2>{e.organization}</h2>
              <h3>{e.role}</h3>
              <p>{e.summary}</p>
              <details>
                <summary>Technical details</summary>
                <ul>
                  {e.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </details>
              <Chips items={e.tools} />
            </article>
          ))}
        </div>
        <aside className="sideSheet">
          <h2>Experience timeline</h2>
          {[p.experience[0], p.experience[2], p.experience[1]].map((e) => (
            <p key={e.organization}>
              <strong>{e.organization}</strong>
              <br />
              {e.period}
            </p>
          ))}
          <a href={url("/resume/")}>View résumé</a>
        </aside>
      </div>
    </>
  );
}
export function Research() {
  return (
    <>
      <Intro
        kicker="Work / Research"
        title="Research."
        desc="Research from TJ Quantum Lab and George Mason, with earlier team projects in water quality, ecological modeling and augmented reality."
      />
      <WorkNav />
      <SuperpositionCard />
      <div className="innerLayout">
        <div>
          <article className="sheet">
            <span className="infoTag">
              Mason Living Innovation Lab & Tyrula LLC
            </span>
            <h2>Applied AI at George Mason</h2>
            <p>{p.experience[0].summary}</p>
            <ul>
              {p.experience[0].details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </article>
          {p.research.map((r) => (
            <article className="sheet" key={r.name}>
              <h2>{r.name}</h2>
              <p>{r.summary}</p>
              <div className="linkRow">
                <a href={r.url}>
                  {r.name === "ARCLE" ? "Project source" : "Public profile"}
                </a>
              </div>
            </article>
          ))}
        </div>
        <aside className="sideSheet">
          <h2>Project evidence</h2>
          <p>
            PitchVision’s labeled tracking windows connect a computer vision
            question to measurable failure cases.
          </p>
          <a href={url("/projects/pitchvision/")}>
            Read the PitchVision case study
          </a>
        </aside>
      </div>
    </>
  );
}
export function Projects() {
  return (
    <>
      <Intro
        kicker="Work"
        title="Selected work."
        desc="Follow a footballer, replay a worker failure, run a market auction or compare quantum-inspired forecasts with classical models. Each study links the interactive demo to its evidence."
      />
      <WorkNav />
      <div className="workCards">
        <PitchPreview />
        <FaultCard />
      </div>
      <OrderFlowCard />
      <SuperpositionCard />
      <div className="figGrid">
        <figure className="figure">
          <a href={url("/projects/pitchvision/")}>
            <Image
              src={url(pitch.figures[0].src)}
              width={1280}
              height={800}
              sizes="(max-width:620px) 100vw, 50vw"
              alt={pitch.figures[0].alt}
            />
          </a>
          <figcaption>
            {pitch.figures[0].caption}{" "}
            <a href={url("/credits/pitch-sources.txt")}>Credits</a>
          </figcaption>
        </figure>
        <figure className="figure">
          <a href={url("/projects/faultline/")}>
            <Image
              src={url(fault.image.src)}
              width={1280}
              height={800}
              alt={fault.image.alt}
            />
          </a>
          <figcaption>{fault.image.caption}</figcaption>
        </figure>
      </div>
    </>
  );
}
export function OrderFlowCaseStudy() {
  const source = "https://github.com/medhanshxverma/orderflow";
  const release = source + "/blob/v0.3.0/";
  return (
    <>
      <Intro kicker="Engineering case study" title="OrderFlow." desc="What determines which order fills first when simulated traders reach a venue at different times?" />
      <WorkNav />
      <article className="sheet">
        <h2>From an agent decision to a fill</h2>
        <p>Ten default participants trade one synthetic instrument across three venues. A seeded scheduler delivers their messages with simulated latency. Each continuous book runs a C++20 price-time matcher compiled to WebAssembly. A browser worker processes events while the interface lets you follow a fill back to its orders.</p>
        <p>Opening and closing auctions pool orders before choosing a clearing price. Holding the initial conditions and random seed fixed lets the same session be replayed and execution policies compared.</p>
        <h2>How the matcher was checked</h2>
        <p>A scan-based reference and two queue implementations agreed after each of one million randomized commands. In a separate auction experiment, 12,960 small-book allocations checked clearing price, quantity and fill order.</p>
        <p>In five native continuous trials with 8,192 resting orders, the median was 7.85 million commands per second. Each trial alternated cancellations and placements for 262,144 commands. This measures the in-process matcher and driver. Network transport, disk commits and browser rendering fall outside the timing boundary.</p>
        <h2>Project direction</h2>
        <p>I defined the research questions, workspaces and interactions. Codex implemented the simulator and ran the experiments. The public demo runs on synthetic orders and simulated fills.</p>
        <div className="linkRow">
          <a href="https://medhanshxverma.github.io/orderflow/">Run Market Theatre</a>
          <a href={source}>Source repository</a>
          <a href={release + "docs/ORBIT.md"}>Orbit engineering study</a>
          <a href={release + "docs/CONTINUOUS.md"}>Native trial conditions</a>
          <a href={release + "docs/ORBIT_ACCEPTANCE.md"}>Experiment evidence</a>
        </div>
      </article>
    </>
  );
}
export function CaseStudy({ isPitch }: { isPitch: boolean }) {
  const d = isPitch ? pitch : fault;
  const brief = isPitch ? briefs.pitchvision : briefs.faultline;
  const links = isPitch
    ? pitch.links
    : [
        { label: "Live Control Room", url: fault.links.demo },
        { label: "GitHub repository", url: fault.links.repo },
        { label: "Engineering case study", url: fault.links.study },
        { label: "Precommit recording", url: fault.links.recording },
        { label: "Benchmarks", url: fault.links.benchmark },
      ];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: d.title,
            url: origin + "/projects/" + d.title.toLowerCase() + "/",
            description: d.subtitle,
            sameAs: links.slice(0, 2).map((l) => l.url),
          }),
        }}
      />
      <Intro
        kicker="Engineering case study"
        title={d.title + "."}
        desc={brief.problem}
      >
        {links.slice(0, 2).map((l, i) => (
          <a
            key={l.url}
            className={"button " + (!i ? "primary" : "")}
            href={l.url}
          >
            {i ? <Code2 /> : <BookOpen />}
            {l.label}
          </a>
        ))}
      </Intro>
      <WorkNav />
      <div className="caseDigest">
        <div>
          <h2>What the experiment showed</h2>
          <p>
            {brief.result} {brief.limitation}
          </p>
          <a href={brief.evidenceUrl}>{brief.evidenceLabel}</a>
        </div>
        <div>
          <h2>Who built what</h2>
          <p>{brief.contribution}</p>
        </div>
      </div>
      {isPitch ? <PitchPreview full /> : <FaultCard full />}
      <div className="stats">
        {d.metrics.map((m) => (
          <div className="stat" key={m.label}>
            <strong>{m.value}</strong>
            <span>{m.label}</span>
          </div>
        ))}
      </div>
      <div className="innerLayout caseBody">
        <article className="sheet">
          <span className="infoTag">Engineering notes</span>
          <h2>
            {isPitch ? "The tiled detection pipeline" : "The job lifecycle"}
          </h2>
          <ol className="pipeline">
            {brief.architecture.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ol>
          {d.sections.map((s) => (
            <section key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </section>
          ))}
        </article>
        <aside className="sideSheet">
          <h2>Project record</h2>
          <Chips items={d.stack} />
          {links.map((l) => (
            <a key={l.url} href={l.url}>
              {l.label}
            </a>
          ))}
        </aside>
      </div>
      {isPitch ? (
        <>
          <div className="figGrid">
            {pitch.figures.map((f) => (
              <figure className="figure" key={f.src}>
                <Image src={url(f.src)} alt={f.alt} width={1280} height={800} />
                <figcaption>
                  {f.caption}
                  <small>
                    {f.credit} <a href={f.sourceUrl}>Original figure</a> ·{" "}
                    <a href={url("/credits/pitch-sources.txt")}>Credits</a>
                  </small>
                </figcaption>
              </figure>
            ))}
          </div>
        </>
      ) : (
        <div className="figGrid">
          <figure className="figure">
            <h3>{fault.chart.title}</h3>
            <div className="barChart">
              {fault.chart.rows.map((r) => (
                <div className="bar" key={r.label}>
                  <span>{r.label}</span>
                  <i style={{ width: (r.value / 930) * 100 + "%" }} />
                  <strong>{r.value}</strong>
                </div>
              ))}
            </div>
            <figcaption>
              {fault.chart.unit}. {fault.chart.caption}
            </figcaption>
          </figure>
          <figure className="figure">
            <Image
              src={url(fault.image.src)}
              alt={fault.image.alt}
              width={1280}
              height={800}
            />
            <figcaption>{fault.image.caption}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
export function Notes() {
  return (
    <>
      <Intro
        kicker="Notes"
        title="Cricket to Code."
        desc="Published essays on AI, data ethics, leadership and what happens on the cricket pitch."
      >
        <a className="button" href={p.medium}>
          Medium archive
        </a>
      </Intro>
      <div className="notesGrid">
        {notes().map((n) => (
          <article className="noteEntry" key={n.url}>
            <div className="infoTag">
              <span>{n.tag}</span>
              <time dateTime={n.date}>
                {new Date(n.date + "T12:00:00Z").toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                  timeZone: "UTC",
                })}
              </time>
            </div>
            <h2>
              <a href={n.url}>{n.title}</a>
            </h2>
            <p>{n.summary}</p>
            <a href={n.url}>Read on Medium</a>
          </article>
        ))}
      </div>
    </>
  );
}
export function Resume() {
  return (
    <div className="resume">
      <Intro
        kicker="Résumé"
        title={p.name + "."}
        desc="Computer Science undergraduate at the University of Virginia · Economics minor · Expected May 2029"
      >
        <PdfLink />
        <PrintButton />
      </Intro>
      <School />
      <div className="sheet">
        <h2>Technical experience</h2>
        {p.experience.map((e) => (
          <section key={e.organization}>
            <span className="infoTag">{e.period}</span>
            <h3>{e.organization}</h3>
            <strong>{e.role}</strong>
            <p>{e.summary}</p>
          </section>
        ))}
      </div>
      <div className="sheet">
        <h2>Selected projects & research</h2>
        <h3>
          <a href={url("/projects/pitchvision/")}>PitchVision</a>
        </h3>
        <p>I specified the reconstruction of my earlier football tracker. Codex built the Python, OpenCV, YOLOv8 and ByteTrack pipeline. On one labeled 30-second window, tiling raised recall from 5.5% to 41.8% and identity switches from 2 to 54.</p>
        <h3>
          <a href={url("/projects/faultline/")}>Faultline</a>
        </h3>
        <p>
          I specified the failure and integrity requirements for this Go and PostgreSQL lab. Codex implemented the leases, retries and fenced result commits. Ten single-host failure scenarios produced zero duplicate committed results.
        </p>
        <h3><a href={url("/projects/orderflow/")}>OrderFlow</a></h3>
        <p>I directed an agent-driven, three-venue market simulator with auctions and a C++20 matcher compiled to WebAssembly. Codex implemented it and tested the matcher against an independent reference on one million randomized commands.</p>
        <h3><a href={url("/research/superposition/")}>Superposition</a></h3>
        <p>My original TJ Quantum Lab model studied daily market direction. The AI-assisted follow-up reconstructed the matrix of 5,340 SPY transitions, tested square-root filtering and compared held-out forecasts with classical models.</p>
        {p.research.map((r) => (
          <section key={r.name}>
            <h3>{r.name}</h3>
            <p>{r.summary}</p>
          </section>
        ))}
      </div>
      <Community />
      <Awards />
    </div>
  );
}
export function Contact() {
  return (
    <>
      <Intro
        kicker="Contact"
        title="Get in touch."
        desc="For internship opportunities, research or collaboration, reach me through LinkedIn. My project repositories and engineering records are on GitHub."
      />
      <div className="sheet">
        <h2>Public profiles</h2>
        <div className="linkRow">
          <a className="button primary" href={p.linkedin}>
            Message on LinkedIn
          </a>
          <a className="button" href={p.github}>
            GitHub profile
          </a>
          <PdfLink />
        </div>
      </div>
    </>
  );
}
