import SuperpositionCaseStudy from "@/components/SuperpositionCaseStudy";
import { notFound } from "next/navigation";
import { origin, routes } from "@/lib/site";
import {
  About,
  Projects,
  OrderFlowCaseStudy,
  CaseStudy,
  Experience,
  Research,
  Notes,
  Resume,
  Contact,
} from "@/components/Pages";
type Props = { params: Promise<{ path: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return routes
    .slice(1)
    .map((r) => ({ path: r.path.split("/").filter(Boolean) }));
}
export async function generateMetadata({ params }: Props) {
  const path = "/" + (await params).path.join("/") + "/";
  const r = routes.find((r) => r.path === path);
  if (!r) return {};
  return {
    title: r.title,
    description: r.description,
    alternates: { canonical: origin + path },
    openGraph: {
      title: r.title + " · Medhansh Verma",
      description: r.description,
      url: origin + path,
      images: [origin + "/images/social.png"],
    },
  };
}
export default async function Page({ params }: Props) {
  switch ((await params).path.join("/")) {
    case "about":
      return <About />;
    case "projects":
      return <Projects />;
    case "projects/pitchvision":
      return <CaseStudy isPitch />;
    case "projects/faultline":
      return <CaseStudy isPitch={false} />;
    case "projects/orderflow":
      return <OrderFlowCaseStudy />;
    case "experience":
      return <Experience />;
    case "research/superposition":
      return <SuperpositionCaseStudy />;
    case "research":
      return <Research />;
    case "notes":
      return <Notes />;
    case "resume":
      return <Resume />;
    case "contact":
      return <Contact />;
    default:
      notFound();
  }
}
