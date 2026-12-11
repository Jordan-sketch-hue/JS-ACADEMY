import Link from "next/link";
import { Mic2, Music4, FileText, Handshake } from "lucide-react";

const SERVICES = [
  {
    icon: Mic2,
    title: "Music Production",
    desc: "Bring your creative vision to life. Discuss a new recording or production project with the label.",
    cta: "Discuss Your Project",
    href: "/work-with-us?type=production",
    color: "roots-red",
  },
  {
    icon: Music4,
    title: "Artist Collaboration",
    desc: "Connect with the label for creative opportunities, featured appearances and joint productions.",
    cta: "Submit Your Music",
    href: "/submissions",
    color: "record-gold",
  },
  {
    icon: FileText,
    title: "Music Licensing",
    desc: "Enquire about approved commercial usage of Shearer Don Records catalogue for film, TV or digital.",
    cta: "Request Music Rights",
    href: "/licensing",
    color: "deep-green",
  },
  {
    icon: Handshake,
    title: "Industry Partnerships",
    desc: "Distribution, promotion and business relationships for labels, promoters and industry professionals.",
    cta: "Let's Work Together",
    href: "/work-with-us?type=partnership",
    color: "warm-ivory",
  },
];

export function WorkWithUs() {
  return (
    <section className="py-24 px-6 border-b border-border">
      <div className="max-w-6xl mx-auto">
        <div className="text-[10px] tracking-[0.4em] text-muted uppercase font-body mb-4">
          Work With Shearer Don
        </div>
        <h2 className="display text-5xl md:text-6xl text-warm-ivory mb-16">
          LET'S MAKE<br />MUSIC.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.title}
                href={s.href}
                className="group block p-8 border border-border hover:border-record-gold/50 transition-colors"
                style={{ background: "#0d0d0d" }}
              >
                <Icon
                  size={28}
                  className="mb-6 transition-colors"
                  style={{ color: s.color === "roots-red" ? "var(--color-roots-red)" : s.color === "record-gold" ? "var(--color-record-gold)" : s.color === "deep-green" ? "var(--color-deep-green)" : "var(--color-warm-ivory)" }}
                />
                <div className="display text-2xl text-warm-ivory group-hover:text-record-gold transition-colors mb-3">
                  {s.title}
                </div>
                <p className="text-muted text-sm font-body leading-relaxed mb-6">{s.desc}</p>
                <div className="display text-xs tracking-widest text-muted group-hover:text-record-gold transition-colors">
                  {s.cta} ↗
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
