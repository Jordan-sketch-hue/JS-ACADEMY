import { notFound } from "next/navigation";
import Link from "next/link";
import { getSql } from "@/lib/db";

export const dynamic = 'force-dynamic';


export default async function NewsPostPage({ params }: { params: { slug: string } }) {
  const rows = await getSql()`SELECT * FROM lmr_news_posts WHERE slug = ${params.slug} AND status = 'published' LIMIT 1`.catch(() => []);
  if (!rows.length) notFound();
  const post = rows[0];

  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 760, margin: "0 auto" }}>
      <Link href="/news" style={{ color: "var(--silver)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", textDecoration: "none" }}>← News</Link>
      <div style={{ marginTop: 40 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 12 }}>
          {post.published_at ? new Date(post.published_at).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }) : ""}
        </p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(36px, 5vw, 64px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1.1, marginBottom: 32 }}>{post.title}</h1>
        {post.cover_image_url && (
          <div style={{ aspectRatio: "16/9", background: `url(${post.cover_image_url}) center/cover`, borderRadius: 4, marginBottom: 40 }} />
        )}
        {post.content && (
          <div
            style={{ color: "var(--silver)", fontSize: 16, lineHeight: 1.9 }}
            dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, "<br/>") }}
          />
        )}
      </div>
    </main>
  );
}
