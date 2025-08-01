# Digital Wallet Payment Platform

A comprehensive wallet-based payment platform built with Next.js, TypeScript, and PostgreSQL, featuring secure user authentication, P2P transfers, on-ramp transactions, and a complete banking simulation for seamless digital payments.

## 🚀 Features

### Core Wallet Features
- **User Authentication** - Secure login with NextAuth.js
- **Digital Wallet Management** - Real-time balance tracking with available and locked amounts
- **P2P Money Transfer** - Send money to other users using phone numbers
- **Wallet Recharge** - Add money to wallet through bank integration
- **Transaction History** - Complete transaction tracking and history
- **Real-time Updates** - Live balance and transaction updates

### Banking Integration
- **Mock Bank Interface** - Simulated  Bank netbanking portal
- **Webhook Processing** - Secure payment processing via webhooks
- **Transaction Status Tracking** - Real-time status updates for payments

### User Experience
- **Modern Dashboard** - Clean, responsive dashboard with balance cards
- **Quick Actions** - Easy access to common payment functions
- **Mobile Responsive** - Optimized for all device sizes
- **Real-time Feedback** - Loading states and success/error messages

## 🏗️ Architecture

This is a monorepo built with **Turborepo** containing multiple applications:

### Applications (`apps/`)
- **`user-app`** - Main user-facing application (Next.js)
- **`merchant-app`** - Merchant dashboard application (Next.js) - *In Development*
- **`mock-bank`** - Simulated bank interface (Next.js)
- **`bank-webhook`** - Webhook processing server (Express.js)

### Packages (`packages/`)
- **`db`** - Database schema and Prisma client
- **`ui`** - Shared UI components
- **`store`** - Global state management with Recoil
- **`eslint-config`** - Shared ESLint configuration
- **`typescript-config`** - Shared TypeScript configuration

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Recoil** - Global state management

### Backend
- **Next.js API Routes** - Server-side API endpoints
- **Express.js** - Webhook processing server
- **Prisma** - Database ORM
- **PostgreSQL** - Primary database

### Authentication & Security
- **NextAuth.js** - Authentication framework
- **bcrypt** - Password hashing
- **Session management** - Secure user sessions

### Development Tools
- **Turborepo** - Monorepo build system
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📊 Database Schema

### Core Models
- **User** - User accounts with authentication
- **Balance** - Digital wallet balance tracking (available/locked)
- **p2pTransfer** - Peer-to-peer transfer records
- **OnRampTransaction** - Bank-to-wallet recharge records
- **Merchant** - Merchant account management

### Key Features
- **Atomic Transactions** - Database-level transaction safety
- **Balance Locking** - Prevents race conditions during transfers
- **Audit Trail** - Complete transaction history

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- npm 10.2.4+

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd paytm-final
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/paytm_db"
   NEXTAUTH_SECRET="your-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   cd packages/db
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

### Running Individual Applications

- **User App**: http://localhost:3000
- **Merchant App**: http://localhost:3001 *(In Development)*
- **Mock Bank**: http://localhost:3004
- **Bank Webhook**: http://localhost:3003

## 🔄 Payment Flow

### P2P Transfer Flow
1. User enters recipient's phone number and amount
2. System validates recipient exists
3. Database transaction ensures atomicity
4. Balance is deducted from sender and added to recipient
5. Transaction record is created
6. Real-time balance updates

### Wallet Recharge Flow
1. User initiates "Add Money" to wallet with amount
2. System creates pending transaction record
3. User is redirected to mock bank interface
4. Bank processes payment and calls webhook
5. Webhook updates transaction status and wallet balance
6. User is redirected back with success confirmation

## 🏦 Banking Simulation

The application includes a complete banking simulation:

- **Mock HDFC Bank Interface** - Realistic bank login page
- **Webhook Processing** - Secure payment confirmation
- **Transaction Status Tracking** - Real-time status updates
- **Error Handling** - Comprehensive error management

## 🔧 Development

### Available Scripts
```bash
npm run dev          # Start all applications in development mode
npm run build        # Build all applications
npm run lint         # Lint all code
npm run format       # Format code with Prettier
```

### Database Management
```bash
cd packages/db
npx prisma studio    # Open Prisma Studio for database management
npx prisma generate  # Generate Prisma client
npx prisma db push   # Push schema changes to database
```

### Adding New Features
1. Create new API routes in `apps/user-app/app/api/`
2. Add server actions in `apps/user-app/app/lib/actions/`
3. Create UI components in `apps/user-app/components/`
4. Update database schema in `packages/db/prisma/schema.prisma`

## 🧪 Testing the Wallet Platform

1. **Start all services** with `npm run dev`
2. **Register a new user** at http://localhost:3000
3. **Recharge your wallet** through the transfer page
4. **Complete the mock bank payment** process
5. **Send money** to another user via P2P transfer
6. **View transaction history** in the transactions page

## 📁 Project Structure

```
paytm-final/
├── apps/
│   ├── user-app/          # Main user application
│   ├── merchant-app/      # Merchant dashboard (In Development)
│   ├── mock-bank/         # Banking simulation
│   └── bank-webhook/      # Webhook processing
├── packages/
│   ├── db/               # Database and Prisma
│   ├── ui/               # Shared UI components
│   ├── store/            # Global state management
│   └── eslint-config/    # Shared configurations
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with Next.js and TypeScript
- Powered by Prisma and PostgreSQL
- Styled with Tailwind CSS
- Monorepo managed with Turborepo

---

**Note**: This is a demonstration project for learning purposes. For production use, implement proper security measures, error handling, and compliance with financial regulations.
