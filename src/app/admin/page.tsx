import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { verifySessionToken, COOKIE } from "@/lib/admin-auth";
import { sql } from "@/lib/db";
import { AdminTable } from "@/components/admin-table";

export const dynamic = "force-dynamic";

export default async function Admin() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token || !(await verifySessionToken(token))) redirect("/admin/login");

  const db = sql();
  const rows = await db`
    select id, name, phone, email, customer_type, pest, product, location, message, status, created_at
    from inquiries order by created_at desc limit 200
  `;

  return (
    <main className="container py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Operations</p>
          <h1 className="mt-2 text-4xl font-extrabold text-[#123d2b]">Product inquiries</h1>
          <p className="mt-2 text-sm text-[#68776d]">
            Review new leads, contact customers and update response status.
          </p>
        </div>
        <form action="/api/admin/logout" method="post">
          <button className="btn btn-outline">Sign out</button>
        </form>
      </div>
      <div className="mt-8">
        <AdminTable initialRows={rows as never} />
      </div>
    </main>
  );
}
