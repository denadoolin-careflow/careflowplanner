import { cn } from "@/lib/utils";
import seal from "@/assets/brand/careflow-seal-logo.png.asset.json";
import petalLogo from "@/assets/brand/careflow-petal-logo.png.asset.json";

export function Seal({ className }: { className?: string }) {
  return <img src={seal.url} alt="" className={cn("inline-block size-10 shrink-0 rounded-full", className)} />;
}
export function PetalLogo({ className }: { className?: string }) {
  return <img src={petalLogo.url} alt="CareFlow petal logo" loading="lazy" className={cn("inline-block size-20 shrink-0 object-contain", className)} />;
}
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-baseline gap-1.5", className)}>
      <span className="wordmark-text font-display text-[22px] font-semibold leading-none">CareFlow</span>
      <span className="text-[12px] font-extrabold uppercase tracking-[.16em] text-muted-foreground">Studio</span>
    </span>
  );
}
