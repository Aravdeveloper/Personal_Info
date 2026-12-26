"use client";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/content/profile";
import { asset } from "@/lib/site";

const links = [
  { href: "/#about", label: "About", id: "about" },
  { href: "/expertise/", label: "Expertise", id: "expertise" },
  { href: "/#experience", label: "Experience", id: "experience" },
  { href: "/projects/", label: "Projects", id: "projects" },
  { href: "/#contact", label: "Contact", id: "contact" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (path !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setSection(e.target.id)),
      { rootMargin: "-45% 0px -50%" },
    );
    document.querySelectorAll("main section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const active = path === "/" ? section : path.split("/")[1];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-[var(--glass)] backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>{profile.shortName}</Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex">
            {links.map((l) => (
              <li key={l.id} className="relative">
                <Link href={l.href} aria-current={active === l.id ? "true" : undefined}
                  className={`relative z-10 flex h-11 items-center px-3.5 text-[.95rem] transition-colors hover:text-ink ${active === l.id ? "text-ink" : "text-muted"}`}>
                  {l.label}
                </Link>
                {active === l.id && <motion.span layoutId="nav-active" className="absolute inset-y-1 inset-x-0 rounded-lg bg-raised" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1">
          <a href={asset(profile.resumePdf)} download className="btn btn-line !hidden !min-h-10 text-[.95rem] md:!inline-flex"><Download size={17} aria-hidden />Resume</a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} className="grid size-11 place-items-center md:hidden">
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 -bottom-px h-px origin-left bg-[linear-gradient(90deg,var(--violet),var(--cyan))]" />
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden bg-bg md:hidden">
            <ul className="wrap py-3">
              {links.map((l) => <li key={l.id}><Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-lg">{l.label}</Link></li>)}
              <li><a href={asset(profile.resumePdf)} download className="btn btn-main my-2 w-full"><Download size={18} aria-hidden />Download resume</a></li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
