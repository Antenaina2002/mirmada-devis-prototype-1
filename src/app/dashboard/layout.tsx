import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Users, Package, FileText, Settings, LogOut } from "lucide-react";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex h-screen bg-slate-50">
      <aside className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-6">
          <h2 className="text-xl font-bold text-blue-400">ALU GESTION</h2>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
            <LayoutDashboard size={20} /> Tableau de bord
          </Link>
          <Link href="/dashboard/quotes" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
            <FileText size={20} /> Devis
          </Link>
          <Link href="/dashboard/clients" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
            <Users size={20} /> Clients
          </Link>
          <Link href="/dashboard/products" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
            <Package size={20} /> Catalogue
          </Link>
          <Link href="/dashboard/settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors">
            <Settings size={20} /> Paramètres
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <p className="font-medium">{session.user?.name}</p>
              <p className="text-slate-400">{(session.user as any).role}</p>
            </div>
            <Link href="/api/auth/signout" className="p-2 hover:bg-slate-800 rounded-lg">
              <LogOut size={20} />
            </Link>
          </div>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
