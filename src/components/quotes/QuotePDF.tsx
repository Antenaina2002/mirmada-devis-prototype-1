"use client";

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  companyInfo: {
    width: "50%",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e293b",
  },
  clientInfo: {
    marginTop: 20,
    padding: 10,
    border: 1,
    borderColor: "#e2e8f0",
  },
  table: {
    marginTop: 30,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f8fafc",
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
    padding: 5,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    padding: 5,
  },
  colDesc: { width: "40%" },
  colQty: { width: "15%", textAlign: "center" },
  colPrice: { width: "20%", textAlign: "right" },
  colTotal: { width: "25%", textAlign: "right" },
  totals: {
    marginTop: 20,
    alignItems: "flex-end",
  },
  totalLine: {
    flexDirection: "row",
    marginBottom: 5,
  },
  totalLabel: { width: 100, textAlign: "right", marginRight: 10 },
  totalValue: { width: 100, textAlign: "right" },
  grandTotal: {
    fontSize: 14,
    color: "#2563eb",
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 2,
    borderTopColor: "#2563eb",
  },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    textAlign: "center",
    color: "#64748b",
    fontSize: 8,
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 10,
  },
  signature: {
    marginTop: 40,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  signatureBox: {
    width: "45%",
    height: 80,
    border: 1,
    borderColor: "#e2e8f0",
    padding: 10,
  }
});

export const QuotePDF = ({ quote }: { quote: any }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <View style={styles.companyInfo}>
          <Text style={styles.title}>DEVIS</Text>
          <Text style={{ marginTop: 10 }}>ALU GESTION Madagascar</Text>
          <Text>Logement 1234, Antananarivo</Text>
          <Text>NIF: 1234567890 | RCS: 2026B123</Text>
          <Text>Contact: +261 34 00 000 00</Text>
        </View>
        <View style={{ textAlign: "right" }}>
          <Text style={{ fontWeight: "bold" }}>N° {quote.quoteNumber}</Text>
          <Text>Date: {format(new Date(quote.createdAt), "dd MMMM yyyy", { locale: fr })}</Text>
          <Text>Validité: 30 jours</Text>
        </View>
      </View>

      <View style={styles.clientInfo}>
        <Text style={{ fontWeight: "bold", marginBottom: 5 }}>CLIENT:</Text>
        <Text>{quote.client.name} {quote.client.firstName}</Text>
        <Text>{quote.client.billingAddress}</Text>
        <Text>Chantier: {quote.siteAddress || "Adresse de facturation"}</Text>
      </View>

      <View style={styles.table}>
        <View style={styles.tableHeader}>
          <Text style={styles.colDesc}>Description</Text>
          <Text style={styles.colQty}>Qté / m²</Text>
          <Text style={styles.colPrice}>P.U HT</Text>
          <Text style={styles.colTotal}>Total HT</Text>
        </View>
        {quote.items?.map((item: any, i: number) => (
          <View key={i} style={styles.tableRow}>
            <Text style={styles.colDesc}>{item.description}</Text>
            <Text style={styles.colQty}>{item.quantity}</Text>
            <Text style={styles.colPrice}>{item.unitPriceHT.toLocaleString()} Ar</Text>
            <Text style={styles.colTotal}>{item.totalHT.toLocaleString()} Ar</Text>
          </View>
        ))}
      </View>

      <View style={styles.totals}>
        <View style={styles.totalLine}>
          <Text style={styles.totalLabel}>Total HT</Text>
          <Text style={styles.totalValue}>{quote.subTotalHT.toLocaleString()} Ar</Text>
        </View>
        <View style={styles.totalLine}>
          <Text style={styles.totalLabel}>TVA (20%)</Text>
          <Text style={styles.totalValue}>{quote.tvaAmount.toLocaleString()} Ar</Text>
        </View>
        <View style={[styles.totalLine, styles.grandTotal]}>
          <Text style={styles.totalLabel}>TOTAL TTC</Text>
          <Text style={styles.totalValue}>{quote.totalTTC.toLocaleString()} Ar</Text>
        </View>
      </View>

      <View style={styles.signature}>
        <View style={styles.signatureBox}>
          <Text style={{ color: "#64748b" }}>Cachet Entreprise</Text>
        </View>
        <View style={styles.signatureBox}>
          <Text style={{ color: "#64748b" }}>Bon pour accord (Date et Signature)</Text>
        </View>
      </View>

      <Text style={styles.footer}>
        ALU GESTION - SARL au capital de 1 000 000 Ar - NIF: 1234567890 - RCS: 2026B123
        {"\n"}Merci de votre confiance !
      </Text>
    </Page>
  </Document>
);
