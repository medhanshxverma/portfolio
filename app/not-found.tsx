import { url } from "@/lib/site";
export default function NotFound() {
  return (
    <section className="articleIntro">
      <small className="eyebrow">404</small>
      <h1>Page not found.</h1>
      <a className="button primary" href={url("/")}>
        Return home
      </a>
    </section>
  );
}
