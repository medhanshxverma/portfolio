import type { Metadata } from "next";
import "./style.css";
import { origin, url } from "@/lib/site";
import { Header } from "@/components/Header";
import { Brand } from "@/components/Brand";
import profile from "@/content/profile.json";
export const metadata: Metadata = {
  metadataBase: new URL(origin + "/"),
  title: {
    default: "Medhansh Verma · Personal portfolio",
    template: "%s · Medhansh Verma",
  },
  description:
    "Computer science, economics and cricket. Explore Medhansh Verma’s engineering projects, TJ Quantum Lab research and internship experience.",
  icons: { icon: url("/favicon.svg") },
  openGraph: {
    type: "website",
    siteName: "Medhansh Verma",
    images: [origin + "/images/social.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: [origin + "/images/social.png"],
  },
};
const themeInit =
  "try{const t=localStorage.getItem('mv-theme');document.documentElement.dataset.theme=t||((matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light')}catch{}";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" className="frame">
          {children}
        </main>
        <footer className="frame">
          <a href={url("/")} aria-label="Medhansh home">
            <Brand />
          </a>
          <span>Charlottesville, Virginia</span>
          <div>
            <a href={profile.github}>GitHub</a>
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={url("/contact/")}>Contact</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
