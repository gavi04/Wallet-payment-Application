import { PrismaClient } from '@prisma/client'
import bcrypt from "bcrypt";
const prisma = new PrismaClient()

async function main() {
  const alice = await prisma.user.upsert({
    where: { number: '1111111111' },
    update: {},
    create: {
      number: '1111111111',
      password: await bcrypt.hash('alice', 10),
      name: 'alice',
      Balance: {
        create: {
            amount: 20000,
            locked: 0
        }
      },
      OnRampTransaction: {
        create: {
          startTime: new Date(),
          status: "Success",
          amount: 20000,
          token: "token__1",
          provider: "HDFC Bank",
        },
      },
    },
  })
  const bob = await prisma.user.upsert({
    where: { number: '2222222222' },
    update: {},
    create: {
      number: '2222222222',
      password: await bcrypt.hash('bob', 10),
      name: 'bob',
      Balance: {
        create: {
            amount: 2000,
            locked: 0
        }
      },
      OnRampTransaction: {
        create: {
          startTime: new Date(),
          status: "Failure",
          amount: 2000,
          token: "token__2",
          provider: "HDFC Bank",
        },
      },
    },
  })
  const charlie = await prisma.user.upsert({
    where: { number: '3333333333' },
    update: {},
    create: {
      number: '3333333333',
      password: await bcrypt.hash('charlie', 10),
      name: 'charlie',
      Balance: {
        create: {
            amount: 5000,
            locked: 0
        }
      },
    },
  })
  
  const diana = await prisma.user.upsert({
    where: { number: '4444444444' },
    update: {},
    create: {
      number: '4444444444',
      password: await bcrypt.hash('diana', 10),
      name: 'diana',
      Balance: {
        create: {
            amount: 15000,
            locked: 0
        }
      },
    },
  })
  
  console.log({ alice, bob, charlie, diana })
}
main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })