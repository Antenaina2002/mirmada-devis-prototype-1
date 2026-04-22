import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const quotes = await prisma.quote.findMany({
    include: { client: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(quotes);
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const count = await prisma.quote.count();
    const quoteNumber = `DEV-2026-${(count + 1).toString().padStart(4, "0")}`;

    const quote = await prisma.quote.create({
      data: {
        quoteNumber,
        clientId: body.clientId,
        siteAddress: body.siteAddress,
        subTotalHT: body.subTotalHT,
        tvaAmount: body.tvaAmount,
        totalTTC: body.totalTTC,
        items: {
          create: body.items.map((item: any) => ({
            description: item.description,
            quantity: item.quantity,
            unitPriceHT: item.unitPriceHT,
            discount: item.discount || 0,
            type: item.type || "matériel",
            width: item.width,
            height: item.height,
            totalHT: item.totalHT,
          })),
        },
      },
    });
    return NextResponse.json(quote);
  } catch (error) {
    return NextResponse.json({ error: "Error creating quote" }, { status: 500 });
  }
}
