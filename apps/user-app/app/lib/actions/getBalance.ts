"use server";

import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";

export async function getBalance() {
    const session = await getServerSession(authOptions);
    if (!session?.user || !session.user?.id) {
        return {
            message: "Unauthenticated request"
        }
    }

    try {
        const balance = await prisma.balance.findFirst({
            where: {
                userId: Number(session.user.id)
            }
        });

        return {
            amount: balance?.amount || 0,
            locked: balance?.locked || 0
        }
    } catch (error) {
        console.error("Error fetching balance:", error);
        return {
            message: "Error fetching balance"
        }
    }
} 