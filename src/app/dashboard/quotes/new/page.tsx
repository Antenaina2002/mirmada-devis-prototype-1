"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, Trash2 } from "lucide-react";
import { calculateLineHT, calculateTotals } from "@/lib/calculations";

interface Item {
  id: string;
  description: string;
  quantity: number;
  unitPriceHT: number;
  discount: number;
  type: string;
  width?: number;
  height?: number;
  totalHT: number;
}

export default function NewQuotePage() {
  const router = useRouter();
  const [clientId, setClientId] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [siteAddress, setSiteAddress] = useState("");

  const { data: clients } = useQuery({
    queryKey: ["clients"],
    queryFn: () => fetch("/api/clients").then((res) => res.json()),
  });

  const addItem = () => {
    const newItem: Item = {
      id: Math.random().toString(36).substr(2, 9),
      description: "",
      quantity: 1,
      unitPriceHT: 0,
      discount: 0,
      type: "matériel",
      totalHT: 0,
    };
    setItems([...items, newItem]);
  };

  const updateItem = (id: string, field: keyof Item, value: any) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const updatedItem = { ...item, [field]: value };
        if ((field === "width" || field === "height") && updatedItem.width && updatedItem.height) {
          updatedItem.quantity = updatedItem.width * updatedItem.height;
        }
        updatedItem.totalHT = calculateLineHT(updatedItem.quantity, updatedItem.unitPriceHT, updatedItem.discount);
        return updatedItem;
      }
      return item;
    }));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const totals = calculateTotals(items);

  const mutation = useMutation({
    mutationFn: (quoteData: any) => {
      return fetch("/api/quotes", {
        method: "POST",
        body: JSON.stringify(quoteData),
        headers: { "Content-Type": "application/json" },
      }).then((res) => res.json());
    },
    onSuccess: () => {
      router.push("/dashboard/quotes");
    },
  });

  const handleSave = () => {
    if (!clientId) return alert("Veuillez sélectionner un client");
    mutation.mutate({
      clientId,
      siteAddress,
      items,
      ...totals,
    });
  };

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Nouveau Devis</h1>
        <div className="space-x-2">
          <Button variant="outline" onClick={() => router.back()}>Annuler</Button>
          <Button onClick={handleSave} disabled={mutation.isPending}>
            {mutation.isPending ? "Enregistrement..." : "Enregistrer le Devis"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Informations Client</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Client</Label>
              <Select value={clientId} onValueChange={setClientId}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner un client" />
                </SelectTrigger>
                <SelectContent>
                  {clients?.map((c: any) => (
                    <SelectItem key={c.id} value={c.id}>{c.name} {c.firstName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Adresse du chantier</Label>
              <Input
                placeholder="Si différente de l'adresse de facturation"
                value={siteAddress}
                onChange={(e) => setSiteAddress(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Lignes du Devis</CardTitle>
            <Button size="sm" variant="outline" onClick={addItem}>
              <Plus className="mr-2 h-4 w-4" /> Ajouter une ligne
            </Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40%]">Description</TableHead>
                  <TableHead>Métré (L x H)</TableHead>
                  <TableHead>Qté / m²</TableHead>
                  <TableHead>Prix Unit. HT</TableHead>
                  <TableHead>Total HT</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <Input value={item.description} onChange={(e) => updateItem(item.id, "description", e.target.value)} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Input type="number" className="w-16" value={item.width || ""} onChange={(e) => updateItem(item.id, "width", parseFloat(e.target.value))} />
                        <span>x</span>
                        <Input type="number" className="w-16" value={item.height || ""} onChange={(e) => updateItem(item.id, "height", parseFloat(e.target.value))} />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Input type="number" className="w-20" value={item.quantity} onChange={(e) => updateItem(item.id, "quantity", parseFloat(e.target.value))} />
                    </TableCell>
                    <TableCell>
                      <Input type="number" className="w-28" value={item.unitPriceHT} onChange={(e) => updateItem(item.id, "unitPriceHT", parseFloat(e.target.value))} />
                    </TableCell>
                    <TableCell className="font-medium">{item.totalHT.toLocaleString()} Ar</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="mt-6 space-y-2 text-right">
              <div className="text-sm text-slate-600">Sous-total HT: {totals.subTotalHT.toLocaleString()} Ar</div>
              <div className="text-sm text-slate-600">TVA (20%): {totals.tvaAmount.toLocaleString()} Ar</div>
              <div className="text-xl font-bold text-blue-600">Total TTC: {totals.totalTTC.toLocaleString()} Ar</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
