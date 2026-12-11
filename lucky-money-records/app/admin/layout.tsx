import { requireAdmin } from "@/lib/auth";
import { AdminNav } from "@/components/admin/AdminNav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#080808", fontFamily: "var(--font-body)" }}>
      <AdminNav admin={admin} />
      <div style={{ flex: 1, marginLeft: 240, minHeight: "100vh", overflow: "auto" }}>
        {children}
      </div>
    </div>
  );
}
