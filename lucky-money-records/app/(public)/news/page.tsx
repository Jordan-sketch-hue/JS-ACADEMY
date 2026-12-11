import Link from "next/link";
import { getPublishedNews } from "@/lib/db/queries";

export const dynamic = 'force-dynamic';

export const metadata = { title: "News | Lucky Money Records" };

export default async function NewsPage() {
  const posts = await getPublishedNews(20).catch(() => []);

  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>Latest</p>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(48px, 8vw, 96px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 48 }}>NEWS</h1>
      {posts.length === 0 ? (
        <p style={{ color: "var(--silver)", textAlign: "center", marginTop: 80 }}>News coming soon.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {posts.map((p: any) => (
            <Link key={p.id} href={`/news/${p.slug}`} style={{ textDecoration: "none", display: "grid", gridTemplateColumns: "120px 1fr", gap: 24, padding: "24px", background: "var(--graphite)", borderRadius: 4, border: "1px solid rgba(212,175,55,0.06)" }}>
              <div style={{ aspectRatio: "4/3", background: p.coverImageUrl ? `url(${p.coverImageUrl}) center/cover` : "linear-gradient(135deg, #1B1B1B, #111)", borderRadius: 4 }} />
              <div>
                <p style={{ color: "var(--silver)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>
                  {p.publishedAt ? new Date(p.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : ""}
                </p>
                <h2 style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{p.title}</h2>
                {p.excerpt && <p style={{ color: "var(--silver)", fontSize: 13, lineHeight: 1.6 }}>{p.excerpt}</p>}
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
