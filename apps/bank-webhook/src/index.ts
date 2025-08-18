import express from "express";
import db from "@repo/db/client";
const app = express();

app.use(express.json())

// Add CORS headers to allow requests from the mock-bank frontend
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:3004');
    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

// Simple API endpoint for webhook
app.post("/hdfcWebhook", async (req, res) => {
    //TODO: Add zod validation here?
    //TODO: HDFC bank should ideally send us a secret so we know this is sent by them
    const paymentInformation: {
        token: string;
        userId: string;
        amount: string
    } = {
        token: req.body.token,
        userId: req.body.user_identifier,
        amount: req.body.amount
    };

    try {
        // Ensure a Balance row exists, then increment and mark transaction success
        await db.$transaction(async (tx) => {
            await tx.balance.upsert({
                where: { userId: Number(paymentInformation.userId) },
                update: {},
                create: {
                    userId: Number(paymentInformation.userId),
                    amount: 0,
                    locked: 0
                }
            });

            await tx.balance.update({
                where: { userId: Number(paymentInformation.userId) },
                data: {
                    amount: {
                        increment: Number(paymentInformation.amount)
                    }
                }
            });

            await tx.onRampTransaction.updateMany({
                where: { token: paymentInformation.token },
                data: { status: "Success" }
            });
        });

        res.json({
            message: "Captured"
        })
    } catch(e) {
        console.error(e);
        res.status(411).json({
            message: "Error while processing webhook"
        })
    }

})

app.listen(3003);