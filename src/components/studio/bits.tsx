import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { philosophyLinks } from "./Header";

export function Section({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return <section id={id} className={cn("container-site mt-20 md:mt-28", className)}>{children}</section>;
}

export function PhotoPlaceholder({ note, className }: { note: string; className?: string }) {
  return (
    <div role="img" aria-label={note} className={cn("glass flex aspect-[4/5] items-end !rounded-t-[999px] p-6", className)} style={{ backgroundImage: "linear-gradient(160deg, oklch(0.735 0.12 3.7 / .25), oklch(0.847 0.121 82.1 / .25))" }}>
      <p className="text-sm italic text-muted-foreground">Photo note: {note}</p>
    </div>
  );
}

export function PhilosophyMenu() {
  return (
    <nav aria-label="Philosophy pages" className="container-site mt-8">
      <div className="glass flex items-center gap-1 overflow-x-auto !rounded-full p-1.5">
        <span className="eyebrow shrink-0 px-3">Explore</span>
        {philosophyLinks.map((l) => (
          <NavLink key={l.to} to={l.to} end className={({ isActive }) => cn("shrink-0 rounded-full px-4 py-2 text-[14px] font-bold text-studio-plum", isActive && "bg-studio-plum !text-studio-cream")}>{l.label}</NavLink>
        ))}
      </div>
    </nav>
  );
}
