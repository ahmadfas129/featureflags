import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const key = searchParams.get("key");
    const projectId = searchParams.get("projectId");
    const apiKey = req.headers.get("x-api-key");

    // Public endpoint - no session required, API key required
    if (!apiKey) {
      return NextResponse.json({ error: "API key required" }, { status: 401 });
    }

    // Validate key is provided
    if (!key) {
      return NextResponse.json({ error: "Flag key is required" }, { status: 400 });
    }

    // Validate API key
    const keyRecord = await prisma.apiKey.findUnique({
      where: { key: apiKey },
    });

    if (!keyRecord) {
      return NextResponse.json({ error: "Invalid API key" }, { status: 401 });
    }

    // Update last used time
    await prisma.apiKey.update({
      where: { id: keyRecord.id },
      data: { lastUsedAt: new Date() },
    });

    // Get flag
    const flag = await prisma.featureFlag.findFirst({
      where: {
        key,
        ...(projectId && { projectId }),
      },
      include: {
        variants: true,
        rules: { orderBy: { priority: "asc" } },
      },
    });

    if (!flag) {
      return NextResponse.json({ error: "Flag not found" }, { status: 404 });
    }

    // Record evaluation metric
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    await prisma.flagMetric.upsert({
      where: {
        featureFlagId_date: {
          featureFlagId: flag.id,
          date: today,
        },
      },
      create: {
        featureFlagId: flag.id,
        date: today,
        evaluations: 1,
      },
      update: {
        evaluations: {
          increment: 1,
        },
      },
    });

    return NextResponse.json({
      key: flag.key,
      enabled: flag.enabled,
      type: flag.type,
      variants: flag.variants,
      rules: flag.rules,
    });
  } catch (error) {
    console.error("Error evaluating flag:", error);
    return NextResponse.json(
      { error: "Failed to evaluate flag" },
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
    const { featureFlagId, environmentId, value } = body;

    if (!featureFlagId || !environmentId) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const variant = await prisma.flagVariant.upsert({
      where: {
        featureFlagId_environmentId: {
          featureFlagId,
          environmentId,
        },
      },
      create: {
        featureFlagId,
        environmentId,
        value: JSON.stringify(value),
      },
      update: {
        value: JSON.stringify(value),
      },
    });

    return NextResponse.json(variant);
  } catch (error) {
    console.error("Error setting variant:", error);
    return NextResponse.json(
      { error: "Failed to set variant" },
      { status: 500 }
    );
  }
}
