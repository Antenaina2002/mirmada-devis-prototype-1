import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const quote = await prisma.quote.findUnique({
      where: { id },
    });

    if (!quote) return NextResponse.json({ error: "Quote not found" }, { status: 404 });

    const count = await prisma.invoice.count();
    const invoiceNumber = `FAC-2026-${(count + 1).toString().padStart(4, "0")}`;

    const invoice = await prisma.$transaction([
      prisma.invoice.create({
        data: {
          invoiceNumber,
          quoteId: quote.id,
          totalTTC: quote.totalTTC,
        },
      }),
      prisma.quote.update({
        where: { id },
        data: { status: "FACTURE" },
      }),
    ]);

    return NextResponse.json(invoice[0]);
  } catch (error) {
    return NextResponse.json({ error: "Invoice creation failed" }, { status: 500 });
  }
}
