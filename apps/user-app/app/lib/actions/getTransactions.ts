"use server";

import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";

export async function getTransactions() {
    const session = await getServerSession(authOptions);
    if (!session?.user || !session.user?.id) {
        return {
            message: "Unauthenticated request"
        }
    }

    try {
        const userId = Number(session.user.id);

        // Get OnRamp transactions
        const onRampTransactions = await prisma.onRampTransaction.findMany({
            where: {
                userId: userId
            },
            orderBy: {
                startTime: 'desc'
            }
        });

        // Get P2P transfers (both sent and received)
        const p2pTransactions = await prisma.p2pTransfer.findMany({
            where: {
                OR: [
                    { fromUserId: userId },
                    { toUserId: userId }
                ]
            },
            include: {
                fromUser: {
                    select: {
                        name: true,
                        number: true
                    }
                },
                toUser: {
                    select: {
                        name: true,
                        number: true
                    }
                }
            },
            orderBy: {
                timestamp: 'desc'
            }
        });

        return {
            currentUserId: userId,
            onRampTransactions,
            p2pTransactions
        }
    } catch (error) {
        console.error("Error fetching transactions:", error);
        return {
            message: "Error fetching transactions"
        }
    }
} 