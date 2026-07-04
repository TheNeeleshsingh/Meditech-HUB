import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import DashboardClient from "./DashboardClient";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  return <DashboardClient userName={session?.user?.name || 'Client'} hospital={(session?.user as any)?.hospital || ''} />;
}
