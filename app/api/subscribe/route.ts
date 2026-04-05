import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Subscriber = { email: string; subscribedAt: string; source?: string };

function dataPath() {
  return path.join(process.cwd(), "data", "subscribers.json");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const source =
      typeof body.source === "string" ? body.source.slice(0, 80) : "adopt_support";

    if (!email || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const normalized = email.toLowerCase();

    // Vercel/serverless: no persistent local disk — accept valid emails for demo UX
    if (process.env.VERCEL === "1") {
      return NextResponse.json({ ok: true, message: "Thanks — you are subscribed." });
    }

    const file = dataPath();
    let list: Subscriber[] = [];

    try {
      const raw = await fs.readFile(file, "utf8");
      list = JSON.parse(raw) as Subscriber[];
      if (!Array.isArray(list)) list = [];
    } catch {
      list = [];
    }

    if (list.some((s) => s.email === normalized)) {
      return NextResponse.json({ ok: true, message: "You are already subscribed." });
    }

    list.push({
      email: normalized,
      subscribedAt: new Date().toISOString(),
      source,
    });

    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(list, null, 2), "utf8");

    return NextResponse.json({ ok: true, message: "Thanks — you are subscribed." });
  } catch (e) {
    console.error("subscribe error", e);
    return NextResponse.json(
      { error: "Could not save subscription. Try again later." },
      { status: 500 }
    );
  }
}
