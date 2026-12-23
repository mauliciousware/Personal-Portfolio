import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const token = process.env.VERCEL_API_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID || process.env.NEXT_PUBLIC_VERCEL_PROJECT_ID;
  const teamId = process.env.VERCEL_TEAM_ID || process.env.NEXT_PUBLIC_VERCEL_TEAM_ID;
  if (!token || !projectId) {
    return NextResponse.json(null, { status: 503 });
  }

  const params = new URLSearchParams({ projectId, limit: "1" });
  if (teamId) params.set("teamId", teamId);

  try {
    const response = await fetch(`https://api.vercel.com/v6/deployments?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return NextResponse.json(null, { status: 502 });

    const { deployments } = await response.json();
    const latest = deployments[0];
    if (!latest) return NextResponse.json(null);

    return NextResponse.json({
      created: latest.created,
      branch: latest.meta?.githubCommitRef,
      commit: latest.meta?.githubCommitSha?.slice(0, 7),
      message: latest.meta?.githubCommitMessage?.split("\n")[0],
    });
  } catch {
    return NextResponse.json(null, { status: 502 });
  }
}
