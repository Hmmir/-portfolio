import { getSql } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

let memoryClicks = 0;

function checkAuth(request: NextRequest): NextResponse | null {
  if (!process.env.API_SECRET) return null;
  const apiKey = request.headers.get("x-api-key");
  if (apiKey !== process.env.API_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export async function GET(request: NextRequest) {
  const authError = checkAuth(request);
  if (authError) return authError;

  try {
    const sql = getSql();
    if (!sql) {
      return NextResponse.json({ count: memoryClicks });
    }

    const rows = (await sql`SELECT count FROM clicks WHERE id = 1`) as Array<{
      count: number;
    }>;
    const count = rows[0]?.count ?? memoryClicks;
    return NextResponse.json({ count }, {
      headers: {
        "Access-Control-Allow-Origin": request.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "Access-Control-Allow-Methods": "GET, POST",
        "Access-Control-Allow-Headers": "x-api-key, Content-Type",
      }
    });
  } catch {
    return NextResponse.json({ count: memoryClicks });
  }
}

export async function POST(request: NextRequest) {
  const authError = checkAuth(request);
  if (authError) return authError;

  try {
    const sql = getSql();
    if (!sql) {
      memoryClicks += 1;
      return NextResponse.json({ count: memoryClicks });
    }

    const rows = (await sql`UPDATE clicks SET count = count + 1 WHERE id = 1 RETURNING count`) as Array<{
      count: number;
    }>;
    const count = rows[0]?.count ?? memoryClicks;
    return NextResponse.json({ count }, {
      headers: {
        "Access-Control-Allow-Origin": request.headers.get("origin") || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "Access-Control-Allow-Methods": "GET, POST",
        "Access-Control-Allow-Headers": "x-api-key, Content-Type",
      }
    });
  } catch {
    memoryClicks += 1;
    return NextResponse.json({ count: memoryClicks });
  }
}
