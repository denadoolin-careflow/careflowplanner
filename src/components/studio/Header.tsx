import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Seal, Wordmark } from "./Brand";

export const philosophyLinks = [
  { to: "/philosophy", label: "Overview" },
  { to: "/philosophy/story", label: "Our story & mission" },
  { to: "/philosophy/care-rhythm", label: "The Care Rhythm" },
  { to: "/philosophy/care-petals", label: "The Care Petals" },
] as const;
const mainLinks = [
  { to: "/app", label: "The app" },
  { to: "/shop", label: "Shop" },
  { to: "/corner", label: "Care Corner" },
  { to: "/moonscape", label: "Moonscape" },
  { to: "/circle", label: "Circle" },
] as const;

const linkCls = "rounded-full px-3 py-2 text-[15px] font-bold text-studio-plum hover:bg-studio-cream/70";

export function Header() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(false);
  return (
    <header className="sticky top-3 z-40 container-site mt-3">
      <div className="glass flex items-center justify-between gap-3 !rounded-full px-3 py-2 md:px-4">
        <Link to="/landing" className="flex min-w-0 items-center gap-2" aria-label="CareFlow Studio home">
          <Seal />
          <Wordmark className="hidden sm:inline-flex" />
        </Link>
        <nav aria-label="Main" className="hidden items-center lg:flex">
          <div className="relative" onMouseEnter={() => setSub(true)} onMouseLeave={() => setSub(false)} onKeyDown={(e) => { if (e.key === "Escape") setSub(false); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setSub(false); }}>
            <button type="button" className={linkCls + " inline-flex items-center gap-1"} aria-expanded={sub} aria-haspopup="true" onClick={() => setSub(true)}>
              Philosophy <ChevronDown className="size-4" />
            </button>
            {sub && (
              <div className="absolute left-0 top-full pt-2">
                <ul className="glass w-60 p-2">
                  {philosophyLinks.map((l) => (
                    <li key={l.to}><Link to={l.to} className="block rounded-xl px-3 py-2 font-semibold text-studio-plum hover:bg-studio-cream" onClick={() => setSub(false)}>{l.label}</Link></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          {mainLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => cn(linkCls, isActive && "bg-studio-cream/80")}>{l.label}</NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <Link to="/auth" className="pill pill-primary !min-h-11 !px-4">Open the app</Link>
          <button type="button" className="inline-flex size-11 items-center justify-center rounded-full text-studio-plum lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="glass mt-2 p-4 lg:hidden">
          <p className="eyebrow px-3 pb-1">Philosophy</p>
          <ul>
            {philosophyLinks.map((l) => (
              <li key={l.to}><Link to={l.to} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 font-semibold text-studio-plum">{l.label}</Link></li>
            ))}
          </ul>
          <hr className="my-2" />
          <ul>
            {mainLinks.map((l) => (
              <li key={l.to}><Link to={l.to} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2.5 font-bold text-studio-plum">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
