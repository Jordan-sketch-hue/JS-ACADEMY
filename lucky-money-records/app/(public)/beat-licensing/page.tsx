import { getLicenseTiers, getBeatBySlug } from "@/lib/db/queries";

export const metadata = { title: "License a Beat | Lucky Money Records" };

export default async function BeatLicensingPage({ searchParams }: { searchParams: { beat?: string; tier?: string } }) {
  const [tiers, beat] = await Promise.all([
    getLicenseTiers().catch(() => []),
    searchParams.beat ? getBeatBySlug(searchParams.beat).catch(() => null) : Promise.resolve(null),
  ]);

  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 760, margin: "0 auto" }}>
      <p style={{ fontFamily: "var(--font-body)", fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 12 }}>Beat Licensing</p>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(40px, 6vw, 72px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 32 }}>
        LICENSE INQUIRY
      </h1>
      {(beat as any)?.title && (
        <div style={{ background: "var(--graphite)", borderRadius: 4, padding: "16px 20px", marginBottom: 32, border: "1px solid rgba(212,175,55,0.15)" }}>
          <p style={{ color: "var(--silver)", fontSize: 12 }}>Licensing: <span style={{ color: "var(--platinum)", fontWeight: 600 }}>{(beat as any).title}</span></p>
        </div>
      )}
      <form action="/api/beat-license" method="POST" style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {(beat as any)?.id && <input type="hidden" name="beatId" value={(beat as any).id} />}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <Field label="First Name" name="firstName" required />
          <Field label="Last Name" name="lastName" required />
        </div>
        <Field label="Email" name="email" type="email" required />
        <Field label="Artist / Stage Name" name="artistName" required />
        <div>
          <label style={{ display: "block", color: "var(--silver)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>License Type *</label>
          <select name="licenseId" defaultValue={searchParams.tier ?? ""} required style={{ width: "100%", background: "var(--graphite)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: 4, padding: "12px 16px", color: "var(--platinum)", fontSize: 14, fontFamily: "var(--font-body)", boxSizing: "border-box" }}>
            <option value="">Select license...</option>
            {tiers.map((t: any) => (
              <option key={t.id} value={t.id}>{t.name} — ${Number(t.priceUsd).toFixed(0)}</option>
            ))}
          </select>
        </div>
        <div>
          <label style={{ display: "block", color: "var(--silver)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>Intended Use</label>
          <textarea name="intendedUse" rows={4} style={{ width: "100%", background: "var(--graphite)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: 4, padding: "12px 16px", color: "var(--platinum)", fontSize: 14, fontFamily: "var(--font-body)", resize: "vertical", boxSizing: "border-box" }} placeholder="Describe your project, how the beat will be used..." />
        </div>
        <button type="submit" style={{ background: "var(--gold)", color: "#080808", padding: "14px 32px", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", border: "none", borderRadius: 2, cursor: "pointer", alignSelf: "flex-start" }}>
          Submit Licensing Inquiry
        </button>
      </form>
    </main>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label style={{ display: "block", color: "var(--silver)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>{label} {required && "*"}</label>
      <input type={type} name={name} required={required} style={{ width: "100%", background: "var(--graphite)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: 4, padding: "12px 16px", color: "var(--platinum)", fontSize: 14, fontFamily: "var(--font-body)", boxSizing: "border-box" }} />
    </div>
  );
}
