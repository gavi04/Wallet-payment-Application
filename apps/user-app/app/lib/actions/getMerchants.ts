"use server";

import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";

export async function getMerchants() {
    const session = await getServerSession(authOptions);
    if (!session?.user || !session.user?.id) {
        return {
            message: "Unauthenticated request"
        }
    }

    try {
        const dbAny = prisma as any;
        const merchants = await dbAny.merchant.findMany({
            select: {
                id: true,
                name: true,
                number: true,
                email: true
            },
            orderBy: {
                name: 'asc'
            }
        });

        return {
            merchants: merchants
        }
    } catch (error) {
        console.error("Error fetching merchants:", error);
        return {
            message: "Error fetching merchants"
        }
    }
}
