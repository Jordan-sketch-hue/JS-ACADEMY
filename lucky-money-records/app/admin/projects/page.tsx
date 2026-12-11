import { requireAdmin } from "@/lib/auth";
import { getSql } from "@/lib/db";

export const dynamic = 'force-dynamic';
export const metadata = { title: "Projects | Lucky Money HQ" };
export default async function ProjectsPage() {
  await requireAdmin();
  const projects = await getSql()`SELECT * FROM lmr_projects ORDER BY created_at DESC LIMIT 100`.catch(() => []);
  return (
    <div style={{ padding: 32 }}>
      <div style={{ marginBottom: 32 }}>
        <p style={{ color: "var(--gold)", fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: 8 }}>Production</p>
        <h1 style={{ fontFamily: "var(--font-headline)", fontSize: 40, color: "var(--platinum)", letterSpacing: "0.04em" }}>PROJECTS</h1>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {projects.length === 0 ? <p style={{ color: "var(--silver)", textAlign: "center", padding: 40 }}>No projects yet.</p> :
          projects.map((p: any) => (
            <div key={p.id} style={{ background: "var(--graphite)", borderRadius: 4, padding: "20px 24px", border: "1px solid rgba(212,175,55,0.06)", display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center" }}>
              <div>
                <p style={{ color: "var(--platinum)", fontWeight: 600, fontSize: 14, marginBottom: 4 }}>{p.name}</p>
                <p style={{ color: "var(--silver)", fontSize: 12 }}>{p.project_type} · {p.status}</p>
              </div>
              <a href={`/admin/projects/${p.id}`} style={{ color: "var(--gold)", fontSize: 12, textDecoration: "none" }}>View →</a>
            </div>
          ))}
      </div>
    </div>
  );
}
