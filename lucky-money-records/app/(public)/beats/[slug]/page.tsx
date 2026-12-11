import { notFound } from "next/navigation";
import Link from "next/link";
import { getBeatBySlug, getLicenseTiers } from "@/lib/db/queries";
import { BeatDetailClient } from "./BeatDetailClient";

export const dynamic = 'force-dynamic';


export default async function BeatPage({ params }: { params: { slug: string } }) {
  const [beat, tiers] = await Promise.all([
    getBeatBySlug(params.slug).catch(() => null),
    getLicenseTiers().catch(() => []),
  ]);
  if (!beat) notFound();

  return (
    <main style={{ padding: "120px 24px 100px", maxWidth: 1100, margin: "0 auto" }}>
      <Link href="/beats" style={{ color: "var(--silver)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none" }}>
        ← Beat Store
      </Link>
      <BeatDetailClient beat={beat as any} tiers={tiers as any[]} />
    </main>
  );
}
