import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const projectId = searchParams.get("projectId");
    const environmentId = searchParams.get("environmentId");

    if (!projectId) {
      return NextResponse.json(
        { error: "projectId is required" },
        { status: 400 }
      );
    }

    const where: any = { projectId };
    if (environmentId) {
      where.variants = {
        some: { environmentId },
      };
    }

    const flags = await prisma.featureFlag.findMany({
      where,
      include: {
        variants: true,
        rules: true,
        metrics: {
          where: {
            date: {
              gte: new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
            },
          },
        },
      },
    });

    return NextResponse.json(flags);
  } catch (error) {
    console.error("Error fetching flags:", error);
    return NextResponse.json(
      { error: "Failed to fetch flags" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { projectId, name, description, key, type } = body;

    if (!projectId || !name || !key) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const flag = await prisma.featureFlag.create({
      data: {
        projectId,
        name,
        description,
        key,
        type: type || "boolean",
        createdBy: session.user.id,
      },
    });

    return NextResponse.json(flag, { status: 201 });
  } catch (error) {
    console.error("Error creating flag:", error);
    return NextResponse.json(
      { error: "Failed to create flag" },
      { status: 500 }
    );
  }
}
