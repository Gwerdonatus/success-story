// app/api/stories/clap/route.js
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json(); // Expecting { id }
    const { id } = body;

    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    // Since Airtable is removed, we just return success
    // Client is already handling optimistic update
    return NextResponse.json({ ok: true, message: "Clap registered" });
  } catch (err) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
