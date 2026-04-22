"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Copy, FileCheck, Trash2, Download } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { QuotePDF } from "@/components/quotes/QuotePDF";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function QuotesPage() {
  const queryClient = useQueryClient();

  const { data: quotes, isLoading } = useQuery({
    queryKey: ["quotes"],
    queryFn: () => fetch("/api/quotes").then((res) => res.json()),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string, status: string }) =>
      fetch(`/api/quotes/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
        headers: { "Content-Type": "application/json" },
      }).then((res) => res.json()),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["quotes"] }),
  });

  const duplicateMutation = useMutation({
    mutationFn: (id: string) =>
      fetch(`/api/quotes/${id}/duplicate`, { method: "POST" }).then((res) => res.json()),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["quotes"] }),
  });

  const invoiceMutation = useMutation({
    mutationFn: (id: string) =>
      fetch(`/api/quotes/${id}/invoice`, { method: "POST" }).then((res) => res.json()),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["quotes"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      fetch(`/api/quotes/${id}`, { method: "DELETE" }).then((res) => res.json()),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["quotes"] }),
  });

  const getStatusBadge = (status: string) => {
    const styles: any = {
      BROUILLON: "bg-slate-100 text-slate-700",
      ENVOYE: "bg-blue-100 text-blue-700",
      ACCEPTE: "bg-green-100 text-green-700",
      REFUSE: "bg-red-100 text-red-700",
      FACTURE: "bg-purple-100 text-purple-700",
    };
    return <Badge className={styles[status] || ""}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Gestion des Devis</h1>
        <Button asChild>
          <Link href="/dashboard/quotes/new">
            <Plus className="mr-2 h-4 w-4" /> Nouveau Devis
          </Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>N° Devis</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Total TTC</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-10">Chargement...</TableCell>
                </TableRow>
              ) : quotes?.map((quote: any) => (
                <TableRow key={quote.id}>
                  <TableCell className="font-bold">{quote.quoteNumber}</TableCell>
                  <TableCell>{format(new Date(quote.createdAt), "dd/MM/yyyy", { locale: fr })}</TableCell>
                  <TableCell>{quote.client.name} {quote.client.firstName}</TableCell>
                  <TableCell className="font-medium text-blue-600">{quote.totalTTC.toLocaleString()} Ar</TableCell>
                  <TableCell>
                    <Select
                      value={quote.status}
                      onValueChange={(status) => updateStatusMutation.mutate({ id: quote.id, status })}
                    >
                      <SelectTrigger className="w-[130px] h-8">
                        <SelectValue>{getStatusBadge(quote.status)}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="BROUILLON">Brouillon</SelectItem>
                        <SelectItem value="ENVOYE">Envoyé</SelectItem>
                        <SelectItem value="ACCEPTE">Accepté</SelectItem>
                        <SelectItem value="REFUSE">Refusé</SelectItem>
                        <SelectItem value="FACTURE">Facturé</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell className="text-right space-x-1">
                    <PDFDownloadLink document={<QuotePDF quote={quote} />} fileName={`${quote.quoteNumber}.pdf`}>
                      {({ loading }) => (
                        <Button variant="ghost" size="icon" title="Télécharger PDF" disabled={loading}>
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                    </PDFDownloadLink>
                    <Button variant="ghost" size="icon" title="Dupliquer" onClick={() => duplicateMutation.mutate(quote.id)}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-green-600"
                      title="Facturer"
                      onClick={() => { if(confirm("Transformer ce devis en facture ?")) invoiceMutation.mutate(quote.id) }}
                      disabled={quote.status === "FACTURE"}
                    >
                      <FileCheck className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-red-500" title="Supprimer" onClick={() => { if(confirm("Supprimer ce devis ?")) deleteMutation.mutate(quote.id) }}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
