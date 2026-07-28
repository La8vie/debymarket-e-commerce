import { NextRequest, NextResponse } from "next/server";
import { login } from "@/app/admin/lib/auth";

export async function POST(req: NextRequest) {
  const { password } = await req.json();
  const ok = await login(password);
  if (!ok) return NextResponse.json({ error: "Invalid" }, { status: 401 });
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const { logout } = await import("@/app/admin/lib/auth");
  await logout();
  return NextResponse.json({ ok: true });
}
