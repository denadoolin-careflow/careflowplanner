import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { toast } from "sonner";
import { RefreshCw, ExternalLink, AlertTriangle, Copy, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import petalLogo from "@/assets/brand/careflow-petal-logo.png.asset.json";
import sealLogo from "@/assets/brand/careflow-seal-logo.png.asset.json";

const PHASES = [
  { id: "plan", label: "Plan" },
  { id: "grow", label: "Grow" },
  { id: "care", label: "Care" },
  { id: "letgo", label: "Let go" },
] as const;

// Detect known in-app browsers that block Google OAuth (Instagram/Facebook/
// TikTok/LinkedIn webviews). These don't let users complete sign-in and just
// show "you don't have access".
function detectInAppBrowser(): string | null {
  if (typeof navigator === "undefined") return null;
  const ua = navigator.userAgent || "";
  if (/Instagram/i.test(ua)) return "Instagram";
  if (/FBAN|FBAV|FB_IAB|FBIOS/i.test(ua)) return "Facebook";
  if (/Twitter/i.test(ua)) return "Twitter";
  if (/Line\//i.test(ua)) return "Line";
  if (/TikTok|musical_ly/i.test(ua)) return "TikTok";
  if (/LinkedInApp/i.test(ua)) return "LinkedIn";
  if (/MicroMessenger/i.test(ua)) return "WeChat";
  return null;
}

export default function Auth() {
  const { user, loading } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [inApp] = useState<string | null>(() => detectInAppBrowser());
  const [oauthError, setOauthError] = useState<string | null>(null);
  const [resetEmail, setResetEmail] = useState("");
  const [tab, setTab] = useState<"signin" | "signup">("signin");

  // (QuizPromo defined at module bottom)

  useEffect(() => {
    if (user) navigate("/", { replace: true });
  }, [user, navigate]);

  // Surface OAuth errors that Supabase returns via the URL hash/query
  // (e.g. "?error=access_denied&error_description=..."). Without this the
  // user just lands back on /auth with no explanation.
  useEffect(() => {
    try {
      const hash = window.location.hash.startsWith("#")
        ? new URLSearchParams(window.location.hash.slice(1))
        : null;
      const query = new URLSearchParams(window.location.search);
      const err =
        query.get("error_description") ||
        query.get("error") ||
        hash?.get("error_description") ||
        hash?.get("error");
      if (err) {
        setOauthError(decodeURIComponent(err.replace(/\+/g, " ")));
        // Clean the URL so the banner doesn't reappear on refresh.
        const clean = window.location.origin + window.location.pathname;
        window.history.replaceState({}, "", clean);
      }
    } catch { /* noop */ }
  }, []);

  if (loading) return null;
  if (user) return <Navigate to="/" replace />;

  const signIn = async () => {
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back.");
  };
  const signUp = async () => {
    setBusy(true);
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { emailRedirectTo: window.location.origin, data: { name } },
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Account created — setting up your planner…");
  };

  const sendMagicLink = async () => {
    const target = (resetEmail || email).trim();
    if (!target) return toast.error("Enter your email above first.");
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({
      email: target,
      options: { emailRedirectTo: window.location.origin },
    });
    setBusy(false);
    if (error) return toast.error(error.message);
    toast.success("Check your email for a sign-in link.");
  };

  const copyCurrentUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied — paste it into Safari or Chrome.");
    } catch {
      toast.error("Couldn't copy. Long-press the address bar to copy the URL.");
    }
  };

  const signInGoogle = async () => {
    setOauthError(null);
    if (inApp) {
      toast.error(
        `Google sign-in is blocked inside ${inApp}. Tap the menu (•••) and choose "Open in browser" — Safari or Chrome.`,
        { duration: 8000 },
      );
      return;
    }
    try {
      setBusy(true);
      // Log the origin we're handing to the OAuth broker — the #1 cause of
      // "popup closes, nothing happens" is this origin not being in the
      // project's redirect allow-list (custom domains + preview URLs both
      // need to be reachable). Surfacing it in the console makes that
      // debuggable without guesswork.
      // eslint-disable-next-line no-console
      console.info("[auth] Google sign-in start", {
        origin: window.location.origin,
        href: window.location.href,
        ua: navigator.userAgent,
      });
      const result: any = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
      });
      // eslint-disable-next-line no-console
      console.info("[auth] Google sign-in result", result);
      if (result?.redirected) return;
      if (result?.error) {
        const raw = result.error;
        const msg = String(raw?.message ?? raw ?? "");
        // User closed the Google popup — don't treat as an error.
        if (/cancel|closed|abort/i.test(msg)) return;
        // Map known failures to actionable copy.
        let friendly = msg || "Google sign-in failed.";
        if (/popup/i.test(msg)) {
          friendly = "Your browser blocked the Google pop-up. Allow pop-ups for this site, or use the email magic link below.";
        } else if (/redirect_uri|unauthorized|not allowed|allow.?list/i.test(msg)) {
          friendly = `This origin (${window.location.origin}) isn't authorized for Google sign-in yet. Try the published URL, or contact support to add this domain.`;
        } else if (/missing OAuth secret/i.test(msg)) {
          friendly = "Google provider isn't configured for this environment. Please use the published URL to sign in.";
        } else if (/network|fetch|Failed to fetch/i.test(msg)) {
          friendly = "Network error reaching the sign-in service. Check your connection and try again.";
        }
        setOauthError(friendly);
        toast.error(friendly, { duration: 9000 });
      }
    } catch (e: any) {
      const msg = e?.message ?? "Google sign-in failed. Try again or use email.";
      // eslint-disable-next-line no-console
      console.error("[auth] Google sign-in threw", e);
      if (/cancel|closed|abort/i.test(msg)) return;
      setOauthError(msg);
      toast.error(msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-background text-foreground">
      <div className="grid min-h-screen grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <section className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[hsl(var(--rhythm-plan-tint))] via-background to-[hsl(var(--rhythm-care-tint))] px-7 py-9 sm:p-10 lg:px-16">
          <Link to="/" aria-label="CareFlow home" className="relative z-10 flex items-center gap-3 self-start rounded-lg">
            <img src={petalLogo.url} alt="CareFlow petal logo" className="size-14 object-contain" />
            <span className="font-display text-3xl text-foreground">CareFlow</span>
          </Link>

          <div className="relative z-10 mt-9 max-w-md">
            <p className="font-display text-3xl leading-tight text-foreground sm:text-4xl">
              You're allowed to be cared for too.
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
              We help the people who hold everything together plan with a gentler rhythm, so care flows back to them too.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {PHASES.map((phase) => (
                <span
                  key={phase.id}
                  className="rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider"
                  style={{ background: `hsl(var(--rhythm-${phase.id}-tint))`, color: `hsl(var(--rhythm-${phase.id}-deep))` }}
                >
                  {phase.label}
                </span>
              ))}
            </div>
          </div>

          <img
            src={sealLogo.url}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -right-10 size-48 rounded-full opacity-20"
          />
        </section>

        <main className="flex flex-col justify-center bg-card px-5 py-10 sm:px-8 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
                {tab === "signin" ? "Welcome back" : "Create your account"}
              </p>
              <h1 className="mt-1 font-display text-2xl text-foreground sm:text-3xl">
                {tab === "signin" ? "Sign in to your planner" : "Start your CareFlow"}
              </h1>
            </div>

            {inApp && (
              <div className="mb-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-800 dark:text-amber-200">
                <div className="mb-1 flex items-center gap-1.5 font-semibold">
                  <ExternalLink className="h-3.5 w-3.5" /> Open in your browser
                </div>
                You're inside the <strong>{inApp}</strong> in-app browser. Google sign-in won't work here.
                Tap the menu (•••) and choose <em>Open in Safari/Chrome</em>, then sign in.
              </div>
            )}
            {oauthError && (
              <div className="mb-4 rounded-2xl border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
                <div className="mb-1 flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="h-3.5 w-3.5" /> Google sign-in didn't complete
                </div>
                <p className="mb-2 leading-relaxed text-destructive/90">{oauthError}</p>
                <p className="mb-2 leading-relaxed text-destructive/80">
                  Try again, or use email + password below. On mobile this can also be caused by pop-up blockers or private browsing.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button size="sm" variant="outline" className="h-8" onClick={signInGoogle} disabled={busy}>
                    <RefreshCw className="mr-1.5 h-3.5 w-3.5" /> Retry Google
                  </Button>
                  <Button size="sm" variant="outline" className="h-8" onClick={copyCurrentUrl}>
                    <Copy className="mr-1.5 h-3.5 w-3.5" /> Copy link
                  </Button>
                  <Button size="sm" variant="outline" className="h-8" onClick={sendMagicLink} disabled={busy}>
                    <Mail className="mr-1.5 h-3.5 w-3.5" /> Email me a link
                  </Button>
                </div>
              </div>
            )}
            <Tabs value={tab} onValueChange={(v) => setTab(v as "signin" | "signup")}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="signin">Sign in</TabsTrigger>
                <TabsTrigger value="signup">Create account</TabsTrigger>
              </TabsList>
              <TabsContent value="signin" className="space-y-3 pt-4">
                <div className="space-y-1.5"><Label>Email</Label><Input type="email" inputMode="email" autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} className="h-11 text-base" value={email} onChange={e => setEmail(e.target.value)} /></div>
                <div className="space-y-1.5"><Label>Password</Label><Input type="password" autoComplete="current-password" className="h-11 text-base" value={password} onChange={e => setPassword(e.target.value)} /></div>
                <Button className="w-full" disabled={busy} onClick={signIn}>{busy ? "Signing in…" : "Sign in"}</Button>
                <button
                  type="button"
                  onClick={sendMagicLink}
                  disabled={busy}
                  className="block min-h-11 w-full text-center text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  Forgot password? Email me a magic link instead
                </button>
              </TabsContent>
              <TabsContent value="signup" className="space-y-3 pt-4">
                <div className="space-y-1.5"><Label>Your name</Label><Input autoComplete="name" className="h-11 text-base" value={name} onChange={e => setName(e.target.value)} placeholder="What should we call you?" /></div>
                <div className="space-y-1.5"><Label>Email</Label><Input type="email" inputMode="email" autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} className="h-11 text-base" value={email} onChange={e => setEmail(e.target.value)} /></div>
                <div className="space-y-1.5"><Label>Password</Label><Input type="password" autoComplete="new-password" className="h-11 text-base" value={password} onChange={e => setPassword(e.target.value)} /></div>
                <Button className="w-full" disabled={busy} onClick={signUp}>{busy ? "Creating…" : "Create account"}</Button>
              </TabsContent>
            </Tabs>
            <div className="my-5 flex items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground">
              <div className="h-px flex-1 bg-border" /> or <div className="h-px flex-1 bg-border" />
            </div>
            <Button variant="outline" className="h-11 w-full text-base" disabled={busy} onClick={signInGoogle}>
              Continue with Google
            </Button>
            <p className="mt-4 text-center text-xs text-muted-foreground">
              By continuing you agree to our{" "}
              <Link to="/terms" className="underline underline-offset-2 hover:text-foreground">Terms</Link>
              {" "}and{" "}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">Privacy Policy</Link>.
            </p>

            <p className="mt-6 text-center text-xs text-muted-foreground">
              Not ready yet?{" "}
              <Link to="/waitlist" className="font-medium text-foreground underline underline-offset-4">
                Join the waitlist
              </Link>
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}