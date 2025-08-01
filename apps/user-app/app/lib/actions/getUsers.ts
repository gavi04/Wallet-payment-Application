"use server";

import prisma from "@repo/db/client";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";

export async function getUsers() {
    const session = await getServerSession(authOptions);
    if (!session?.user || !session.user?.id) {
        return {
            message: "Unauthenticated request"
        }
    }

    try {
        const users = await prisma.user.findMany({
            where: {
                id: {
                    not: Number(session.user.id) // Exclude current user
                }
            },
            select: {
                id: true,
                name: true,
                number: true,
                email: true
            }
        });

        return {
            users: users
        }
    } catch (error) {
        console.error("Error fetching users:", error);
        return {
            message: "Error fetching users"
        }
    }
} 