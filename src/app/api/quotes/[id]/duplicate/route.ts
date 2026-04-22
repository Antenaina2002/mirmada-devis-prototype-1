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
    const original = await prisma.quote.findUnique({
      where: { id },
      include: { items: true },
    });

    if (!original) return NextResponse.json({ error: "Quote not found" }, { status: 404 });

    const count = await prisma.quote.count();
    const quoteNumber = `DEV-2026-${(count + 1).toString().padStart(4, "0")}`;

    const copy = await prisma.quote.create({
      data: {
        quoteNumber,
        clientId: original.clientId,
        siteAddress: original.siteAddress,
        subTotalHT: original.subTotalHT,
        tvaAmount: original.tvaAmount,
        totalTTC: original.totalTTC,
        status: "BROUILLON",
        items: {
          create: original.items.map((item) => ({
            description: item.description,
            quantity: item.quantity,
            unitPriceHT: item.unitPriceHT,
            discount: item.discount,
            type: item.type,
            width: item.width,
            height: item.height,
            totalHT: item.totalHT,
          })),
        },
      },
    });

    return NextResponse.json(copy);
  } catch (error) {
    return NextResponse.json({ error: "Duplication failed" }, { status: 500 });
  }
}
