import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { MotionProvider } from "@/components/motion";
import { profile } from "@/content/profile";
import { asset, siteUrl } from "@/lib/site";
import "./globals.css";

const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

const title = `${profile.name} | ${profile.title}`;
const description = "Senior full-stack .NET engineer in Bangalore with 6+ years building enterprise applications in C#, ASP.NET Core, React, Azure and SQL Server, including LLM-powered features.";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name, url: siteUrl }],
  icons: { icon: asset("/icon.svg") },
  openGraph: { type: "website", siteName: profile.name, title, description, images: [{ url: `${siteUrl}/og.png`, width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", images: [`${siteUrl}/og.png`] },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${hanken.variable} ${mono.variable}`}>
      <head>
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
      </head>
      <body>
        <a href="#main" className="btn btn-main fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
        </MotionProvider>
        <footer className="border-t border-line">
          <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-muted">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <ul className="flex flex-wrap items-center gap-1">
              <li><a className="grid size-11 place-items-center hover:text-ink" href={profile.github} aria-label="GitHub profile"><GitHubIcon /></a></li>
              <li><a className="grid size-11 place-items-center hover:text-ink" href={profile.linkedin} aria-label="LinkedIn profile"><LinkedInIcon /></a></li>
              <li><a className="flex min-h-11 items-center px-2 hover:text-ink" href={profile.source}>Site source</a></li>
            </ul>
          </div>
        </footer>
      </body>
    </html>
  );
}
