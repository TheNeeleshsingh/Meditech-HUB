import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import SettingsClient from "./SettingsClient";

export default async function AdminSettings() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== 'ADMIN') {
    redirect('/admin/login');
  }

  return <SettingsClient userName={session.user.name || 'Admin'} email={session.user.email || ''} />;
}
