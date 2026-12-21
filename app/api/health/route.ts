import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "SUSU Commerce Platform",
    timestamp: new Date().toISOString(),
  });
}
