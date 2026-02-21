import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, email, eventDate, eventType, location, message } = body;

    if (!name || !email || !eventDate || !eventType || !location) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // TODO: Wire up to an email service (Resend, SendGrid, etc.)
    console.log("New catering inquiry:", {
      name,
      email,
      eventDate,
      eventType,
      location,
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
