"use client";

import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Users, TrendingUp, CheckCircle } from "lucide-react";

export default function DashboardPage() {
  const { data: quotes } = useQuery({
    queryKey: ["quotes"],
    queryFn: () => fetch("/api/quotes").then((res) => res.json()),
  });

  const { data: clients } = useQuery({
    queryKey: ["clients"],
    queryFn: () => fetch("/api/clients").then((res) => res.json()),
  });

  const stats = {
    totalQuotes: quotes?.length || 0,
    totalClients: clients?.length || 0,
    acceptedQuotes: quotes?.filter((q: any) => q.status === "ACCEPTE" || q.status === "FACTURE").length || 0,
    totalRevenue: quotes?.filter((q: any) => q.status === "ACCEPTE" || q.status === "FACTURE")
      .reduce((acc: number, q: any) => acc + q.totalTTC, 0) || 0,
  };

  const acceptanceRate = stats.totalQuotes > 0
    ? Math.round((stats.acceptedQuotes / stats.totalQuotes) * 100)
    : 0;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-slate-800">Tableau de Bord</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Devis</CardTitle>
            <FileText className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalQuotes}</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">CA Prévisionnel</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.totalRevenue.toLocaleString()} Ar</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Taux d'acceptation</CardTitle>
            <CheckCircle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{acceptanceRate}%</div>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Clients</CardTitle>
            <Users className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalClients}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
