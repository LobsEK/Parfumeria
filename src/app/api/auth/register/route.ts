import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  const { name, identifier, password } = await req.json();

  if (!name || !identifier || !password) {
    return NextResponse.json({ error: "Vyplňte všetky polia" }, { status: 400 });
  }

  const isPhone = /^\+?\d{9,15}$/.test(identifier.replace(/\s/g, ""));
  const isEmail = identifier.includes("@");

  if (!isPhone && !isEmail) {
    return NextResponse.json({ error: "Zadajte platný email alebo telefónne číslo" }, { status: 400 });
  }

  const existing = await db.user.findFirst({
    where: isEmail ? { email: identifier } : { phone: identifier },
  });

  if (existing) {
    return NextResponse.json({ error: "Účet s týmto kontaktom už existuje" }, { status: 409 });
  }

  const hashed = await bcrypt.hash(password, 12);

  await db.user.create({
    data: {
      name,
      email: isEmail ? identifier : null,
      phone: isPhone ? identifier : null,
      password: hashed,
    },
  });

  return NextResponse.json({ ok: true });
}
