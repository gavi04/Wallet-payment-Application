import { NextResponse } from "next/server";
import prisma from "@repo/db/client";
import bcrypt from "bcrypt";

export async function POST(request: Request) {
    try {
        const { phone, name, password } = await request.json();

        if (!phone || !password) {
            return NextResponse.json({ message: "Phone and password are required" }, { status: 400 });
        }

        const existing = await prisma.merchant.findFirst({ where: { number: phone } });
        if (existing) {
            return NextResponse.json({ message: "Merchant already exists" }, { status: 409 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const created = await prisma.merchant.create({
            data: {
                number: phone,
                name: name || null,
                email: null,
                password: hashedPassword
            }
        });

        await prisma.merchantBalance.create({
            data: { merchantId: created.id, amount: 0, locked: 0 }
        });

        return NextResponse.json({ success: true }, { status: 201 });
    } catch (error) {
        console.error("Merchant signup error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}


