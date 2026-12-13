import { guidelines } from "@/components/studio/data/community";

export default function CommunityGuidelines() {
  return <section className="container-site mt-12 max-w-3xl"><div className="glass p-8 md:p-12"><p className="eyebrow">THE CAREFLOW CIRCLE</p><h1 className="mt-3 text-4xl md:text-5xl">Community guidelines</h1><p className="mt-4 text-lg">The Circle community is a soft place to land. To keep it that way:</p><ol className="mt-6 list-decimal space-y-3 pl-6">{guidelines.map((g) => <li key={g}>{g}</li>)}</ol><p className="mt-6 text-muted-foreground">Posts that break these may be hidden, and repeat problems can lead to a suspension.</p></div></section>;
}
