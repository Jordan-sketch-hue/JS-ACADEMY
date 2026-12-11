export const metadata = { title: "Beat Licensing Terms | Lucky Money Records" };

export default function BeatLicensingTermsPage() {
  return (
    <main style={{ padding: "120px 24px 80px", maxWidth: 760, margin: "0 auto" }}>
      <h1 style={{ fontFamily: "var(--font-headline)", fontSize: "clamp(40px, 6vw, 64px)", color: "var(--platinum)", letterSpacing: "0.04em", lineHeight: 1, marginBottom: 48 }}>BEAT LICENSING TERMS</h1>
      <div style={{ color: "var(--silver)", fontSize: 15, lineHeight: 1.9 }}>
        <Section title="Basic License">Non-exclusive use. 10,000 streams, 1,000 sales, 1 music video. MP3 file included. For independent releases only.</Section>
        <Section title="Premium License">Non-exclusive use. 500,000 streams, 10,000 sales, 1 music video. WAV + MP3 files included. Radio and TV broadcast allowed.</Section>
        <Section title="Unlimited License">Non-exclusive, unlimited use. No stream or sales caps. WAV + MP3 + trackouts included. Full radio, TV, and sync usage.</Section>
        <Section title="Exclusive License">Full ownership transfer. Beat removed from public sale. All files included. Requires a written exclusive agreement. Contact us for exclusive pricing.</Section>
        <Section title="Important Notes">All licenses are for recording purposes only. Performance rights must be obtained separately through your PRO. Resale and sublicensing are strictly prohibited.</Section>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <h2 style={{ color: "var(--platinum)", fontWeight: 700, fontSize: 17, marginBottom: 12 }}>{title}</h2>
      <p>{children}</p>
    </div>
  );
}
