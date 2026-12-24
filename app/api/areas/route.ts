import { NextResponse } from "next/server";

import { getServiceAreas } from "@/lib/areas";

// Live service areas for the header.
export async function GET() {
  return NextResponse.json(await getServiceAreas());
}
