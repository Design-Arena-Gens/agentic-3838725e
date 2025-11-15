# LTC Price Tracker

Automated daily Litecoin price monitoring system that sends detailed email reports at 4 PM IST.

## Features

- 📊 Tracks LTC price in Indian Rupees
- 💰 Calculates total value for 2,000 LTC holdings
- 📧 Sends beautifully formatted email reports
- 📈 Tracks historical data with trend analysis
- 🔄 Compares with 24h, 7-day, and 30-day changes
- ⏰ Automated daily execution via Vercel Cron

## Setup

### 1. Environment Variables

Configure these in Vercel Dashboard (Settings → Environment Variables):

```
EMAIL_USER=your-gmail@gmail.com
EMAIL_APP_PASSWORD=your-gmail-app-password
TARGET_EMAIL=sweyjotdhillon@gmail.com
CRON_SECRET=optional-secret-for-security
```

#### Getting Gmail App Password:
1. Go to Google Account settings
2. Enable 2-Step Verification
3. Go to Security → App passwords
4. Generate a password for "Mail"
5. Use this as EMAIL_APP_PASSWORD

### 2. Deploy to Vercel

The cron job runs daily at 4:00 PM IST automatically.

## Testing

Visit the homepage to test email sending and price tracking manually.

## Tech Stack

- Next.js 14 with TypeScript
- Nodemailer for emails
- CoinGecko API for prices
- Vercel Cron Jobs
