# Splitwise AI Clone

A modern AI-powered expense manager built with Next.js 15, featuring real-time collaboration, smart insights, and automated expense management.

## Features

### Core Functionality
- **Group Management**: Create and manage expense groups with multiple members
- **Expense Tracking**: Add personal or shared expenses with flexible split options (equal, percentage, exact)
- **Real-time Sync**: Instant updates across all users using Convex
- **Smart Balances**: Track who owes whom with automatic calculations

### AI-Powered Features
- **Smart Insights**: AI-generated spending analysis and personalized recommendations
- **Receipt Scanner**: OCR + Gemini Vision automatically extracts data from receipts
- **Chatbot Assistant**: Conversational interface for expense queries and advice
- **Settlement Optimization**: AI suggests most efficient debt settlement plans
- **Budget Alerts**: Automated notifications when approaching limits
- **Auto Reports**: Generate detailed PDF reports with charts and summaries
- **Voice Interaction**: Voice-based expense entry and queries
- **Multi-language**: AI adapts insights to user's preferred language

### UI/UX
- Glassmorphism-inspired design
- Dark/light mode support
- Responsive layout
- Intuitive charts and visualizations

## Tech Stack

- **Frontend**: Next.js 15, React, TypeScript, TailwindCSS
- **UI Components**: shadcn/ui, Radix UI
- **Backend**: Convex (real-time database)
- **Authentication**: Clerk
- **AI**: Google Gemini AI
- **Automation**: Inngest
- **Email**: Resend
- **Charts**: Recharts
- **File Upload**: React Dropzone
- **OCR**: Tesseract.js

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**

   Update `.env.local` with your API keys:

   ```env
   # Clerk (Get from https://clerk.com)
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key

   # Convex (Get from https://convex.dev)
   CONVEX_DEPLOYMENT=your_convex_deployment
   NEXT_PUBLIC_CONVEX_URL=your_convex_url

   # Gemini AI (Get from https://ai.google.dev)
   GEMINI_API_KEY=your_gemini_api_key

   # Inngest (Get from https://inngest.com)
   INNGEST_EVENT_KEY=your_inngest_event_key
   INNGEST_SIGNING_KEY=your_inngest_signing_key

   # Resend (Get from https://resend.com)
   RESEND_API_KEY=your_resend_api_key
   ```

3. **Initialize Convex**
   ```bash
   npx convex dev
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

5. **Open in Browser**
   Navigate to `http://localhost:3000`

## Deployment

Deploy to Vercel:

```bash
vercel deploy --prod
```

## Project Structure

```
├── app/
│   ├── (auth)/              # Authentication pages
│   ├── dashboard/           # Main dashboard and features
│   │   ├── expenses/        # Expense management
│   │   ├── groups/          # Group management
│   │   ├── ai-assistant/    # AI chatbot
│   │   ├── scan/            # Receipt scanner
│   │   └── settings/        # User settings
│   ├── api/                 # API routes
│   └── layout.tsx           # Root layout
├── components/
│   ├── ui/                  # UI components
│   └── providers/           # Context providers
├── convex/                  # Convex backend
│   ├── schema.ts            # Database schema
│   ├── users.ts             # User operations
│   ├── groups.ts            # Group operations
│   └── expenses.ts          # Expense operations
├── lib/
│   ├── gemini.ts            # AI functions
│   ├── inngest/             # Background jobs
│   └── utils.ts             # Utility functions
└── public/                  # Static assets
```

## Key Features Implementation

### Receipt Scanning
Upload receipt images and AI extracts:
- Merchant name
- Total amount
- Date
- Category

### AI Chatbot
Ask questions like:
- "What are my top spending categories?"
- "Show me this month's expenses"
- "Give me saving tips"

### Smart Settlements
AI optimizes debt settlements to minimize number of transactions.

### Budget Alerts
Set budget limits and receive automated email alerts when approaching thresholds.

### Voice Input
Use voice commands to add expenses or query data (Web Speech API).

### Multi-language Support
AI insights adapt to your preferred language (English, Spanish, French, German, Hindi, Chinese).

## License

MIT
