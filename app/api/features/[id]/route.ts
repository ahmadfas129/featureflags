import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const flag = await prisma.featureFlag.findUnique({
      where: { id },
      include: {
        variants: true,
        rules: { orderBy: { priority: "asc" } },
        history: { orderBy: { createdAt: "desc" }, take: 20 },
        metrics: { orderBy: { date: "desc" }, take: 30 },
      },
    });

    if (!flag) {
      return NextResponse.json({ error: "Flag not found" }, { status: 404 });
    }

    return NextResponse.json(flag);
  } catch (error) {
    console.error("Error fetching flag:", error);
    return NextResponse.json({ error: "Failed to fetch flag" }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { name, description, enabled } = body;

    const flag = await prisma.featureFlag.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(enabled !== undefined && { enabled }),
      },
    });

    // Create history entry
    await prisma.flagHistory.create({
      data: {
        featureFlagId: id,
        action: enabled !== undefined ? (enabled ? "enabled" : "disabled") : "updated",
        changedBy: session.user.id,
      },
    });

    return NextResponse.json(flag);
  } catch (error) {
    console.error("Error updating flag:", error);
    return NextResponse.json(
      { error: "Failed to update flag" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    await prisma.featureFlag.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting flag:", error);
    return NextResponse.json(
      { error: "Failed to delete flag" },
      { status: 500 }
    );
  }
}
