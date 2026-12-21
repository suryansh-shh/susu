import { NextRequest, NextResponse } from "next/server";
import { addNewsletterSubscriber } from "@/lib/db";
import { isValidEmail, sanitizeText } from "@/lib/validation";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const email = sanitizeText(body?.email, 140);

  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const result = await addNewsletterSubscriber(email);
  return NextResponse.json({
    ok: true,
    alreadySubscribed: !result.created,
    message: result.created
      ? "Welcome to SUSU. You are subscribed to seasonal releases."
      : "You are already on the SUSU private list.",
  });
}
