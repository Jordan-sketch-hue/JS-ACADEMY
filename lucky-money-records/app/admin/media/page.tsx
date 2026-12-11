import { requireAdmin } from "@/lib/auth";

export const dynamic = 'force-dynamic';
export const metadata = { title: "Media | Lucky Money HQ" };
export default async function MediaPage() {
  await requireAdmin();
  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Assets</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>MEDIA LIBRARY</h1>
      </div>
      <div style={{ background: "var(--graphite)", borderRadius: 6, padding: "48px", textAlign: "center", border: "1px dashed rgba(212,175,55,0.2)" }}>
        <p style={{ color: "var(--gold)", fontSize: 32, marginBottom: 16 }}>🎵</p>
        <p style={{ color: "var(--platinum)", fontWeight: 600, fontSize: 15, marginBottom: 8 }}>Upload Media</p>
        <p style={{ color: "var(--silver)", fontSize: 13, marginBottom: 24 }}>Upload cover art, audio previews, and other assets to Cloudflare R2.</p>
        <p style={{ color: "var(--silver)", fontSize: 12 }}>Configure CLOUDFLARE_R2_* environment variables to enable uploads.</p>
      </div>
    </div>
  );
}
