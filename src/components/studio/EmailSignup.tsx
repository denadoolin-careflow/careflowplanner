import { useId, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

type SignupList = "circle" | "app-waitlist";
const emailSchema = z.string().trim().email().max(320);

interface Props {
  list: SignupList;
  buttonLabel: string;
  helperText?: string;
  className?: string;
  compact?: boolean;
  onNight?: boolean;
  success?: ReactNode;
}

/** Studio email signup, saved through the existing CareFlow Club sign-up. */
export function EmailSignup({ list, buttonLabel, helperText, className, compact, onNight, success }: Props) {
  const id = useId();
  const { pathname } = useLocation();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) return setError("Please enter your email.");
    if (!emailSchema.safeParse(email).success) return setError("That email doesn't look quite right.");
    setError(null);
    setStatus("sending");
    const { error: err } = await supabase.rpc("join_careflow_club", { _email: email.trim().toLowerCase(), _first_name: "", _source: `studio-${list}:${pathname}`.slice(0, 200) });
    if (err) { setStatus("idle"); setError("Something went wrong. Please try again in a moment."); return; }
    setStatus("done");
  }

  if (status === "done") {
    return (
      <div className={cn("rounded-3xl p-5", onNight ? "bg-studio-cream/10" : "bg-studio-cream/70", className)} role="status">
        {success ?? (list === "circle" ? (
          <>
            <p className={cn("font-display text-xl", onNight ? "text-studio-cream" : "text-studio-plum")}>You're in the Circle.</p>
            {!compact && <p className="mt-1 text-[15px]">Your starter kit is on its way to your inbox. While you wait, take one slow breath. You've already done something kind for yourself today.</p>}
            <Link to="/moonscape" className={cn("pill mt-3", onNight ? "pill-cream" : "pill-primary")}>Read this month's moonscape</Link>
          </>
        ) : (
          <p className={cn("font-display text-xl", onNight ? "text-studio-cream" : "text-studio-plum")}>You're on the waitlist. We'll let you know the moment CareFlow opens.</p>
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={className}>
      <div className={cn("flex gap-2", compact ? "flex-col" : "flex-col sm:flex-row")}>
        <label htmlFor={id} className="sr-only">Email</label>
        <input id={id} type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined}
          className={cn("h-12 min-w-0 flex-1 rounded-full border px-5 text-[16px] outline-none focus-visible:ring-2 focus-visible:ring-studio-rose", onNight ? "border-studio-cream/30 bg-studio-cream/10 text-studio-cream placeholder:text-studio-cream/60" : "border-border bg-white/80 text-studio-ink")} />
        <button type="submit" disabled={status === "sending"} className={cn("pill shrink-0", onNight ? "pill-cream" : "pill-primary")}>{status === "sending" ? "Joining…" : buttonLabel}</button>
      </div>
      {error && <p id={`${id}-err`} className={cn("mt-2 text-sm font-semibold", onNight ? "text-studio-gold" : "text-destructive")}>{error}</p>}
      {helperText && <p className={cn("mt-2 text-sm", onNight ? "text-studio-cream/75" : "text-muted-foreground")}>{helperText}</p>}
    </form>
  );
}
