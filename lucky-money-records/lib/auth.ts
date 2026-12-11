import { auth } from "@clerk/nextjs/server";
import { getAdminProfile } from "./db/admin-queries";
import { redirect } from "next/navigation";

export type AdminProfile = {
  id: string;
  clerk_id: string;
  role_name: string;
  permissions: Record<string, boolean>;
  full_name: string;
  email: string;
};

export async function requireAdmin(): Promise<AdminProfile> {
  const { userId } = await auth();
  if (!userId) redirect("/admin/sign-in");

  const profile = await getAdminProfile(userId);
  if (!profile) redirect("/admin/sign-in");

  return profile as AdminProfile;
}

export async function requirePermission(
  permission: string
): Promise<AdminProfile> {
  const profile = await requireAdmin();
  const perms = profile.permissions as Record<string, boolean>;
  if (!perms.all && !perms[permission]) {
    redirect("/admin");
  }
  return profile;
}
