"use server";

import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";

export async function payMerchant(merchantPhone: string, amountInPaise: number) {
    const session = await getServerSession(authOptions);
    const fromUserId = session?.user?.id ? Number(session.user.id) : null;
    if (!fromUserId) {
        return { success: false, message: "Unauthenticated" };
    }

    const dbAny = prisma as any;
    const merchant = await dbAny.merchant.findUnique({
        where: { number: merchantPhone },
        select: { id: true, name: true }
    });

    if (!merchant) {
        return { success: false, message: "Merchant not found" };
    }

    try {
        await prisma.$transaction(async (tx) => {
            // Lock user balance
            await tx.$queryRaw`SELECT * FROM "Balance" WHERE "userId" = ${fromUserId} FOR UPDATE`;

            const fromBalance = await tx.balance.findUnique({ where: { userId: fromUserId } });
            if (!fromBalance || fromBalance.amount < amountInPaise) {
                throw new Error("Insufficient funds");
            }

            await tx.balance.update({
                where: { userId: fromUserId },
                data: { amount: { decrement: amountInPaise } }
            });

            // Ensure merchant balance exists then credit
            const txAny = tx as any;
            await txAny.merchantBalance.upsert({
                where: { merchantId: merchant.id },
                update: { amount: { increment: amountInPaise } },
                create: { merchantId: merchant.id, amount: amountInPaise, locked: 0 }
            });

            await txAny.merchantTransaction.create({
                data: {
                    fromUserId,
                    merchantId: merchant.id,
                    amount: amountInPaise,
                    timestamp: new Date()
                }
            });
        });

        return { success: true, message: "Payment successful" };
    } catch (e) {
        return { success: false, message: e instanceof Error ? e.message : "Payment failed" };
    }
}


