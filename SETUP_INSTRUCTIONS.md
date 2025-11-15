# Setup Instructions for LTC Price Tracker

## ✅ Deployment Complete

Your application is live at: **https://agentic-3838725e.vercel.app**

## 🔧 Required Configuration

To enable email functionality, you must configure environment variables in Vercel:

### 1. Set Up Gmail App Password

1. Go to your Google Account: https://myaccount.google.com/
2. Navigate to **Security** → **2-Step Verification** (enable if not already)
3. Go to **Security** → **App passwords**
4. Select app: **Mail**
5. Select device: **Other (Custom name)** → Enter "LTC Tracker"
6. Click **Generate**
7. Copy the 16-character password

### 2. Configure Vercel Environment Variables

1. Go to https://vercel.com/arcada-agentic-models/agentic-3838725e/settings/environment-variables
2. Add these variables:

| Variable Name | Value | Example |
|--------------|-------|---------|
| `EMAIL_USER` | Your Gmail address | your-email@gmail.com |
| `EMAIL_APP_PASSWORD` | App password from step 1 | abcd efgh ijkl mnop |
| `TARGET_EMAIL` | sweyjotdhillon@gmail.com | sweyjotdhillon@gmail.com |
| `CRON_SECRET` | (optional) Random string for security | your-secret-key-123 |

3. Click **Save** for each variable
4. Redeploy the application (Vercel will prompt you, or go to Deployments → Redeploy)

### 3. Set Up Automated Cron Job

**Note:** Your account has reached the Vercel Cron Job limit. You have two options:

#### Option A: Manual Cron Setup (Free Alternative)

Use an external cron service like **cron-job.org** or **EasyCron**:

1. Register at https://cron-job.org (free)
2. Create a new cron job:
   - **URL**: `https://agentic-3838725e.vercel.app/api/cron`
   - **Schedule**: Daily at 10:30 AM UTC (= 4:00 PM IST)
   - **Method**: GET
   - **Header**: `Authorization: Bearer your-secret-key-123` (if using CRON_SECRET)

#### Option B: Upgrade Vercel Plan

1. Upgrade at https://vercel.com/pricing
2. The app will automatically use the built-in cron configuration

### 4. Test Your Setup

1. Visit https://agentic-3838725e.vercel.app
2. Click **"📧 Send Test Email"** to verify email configuration
3. Click **"🚀 Trigger Price Check & Email"** to test the full workflow
4. Check sweyjotdhillon@gmail.com for the email

## 📊 How It Works

- **Frequency**: Daily at 4:00 PM IST
- **Holdings**: 2,000 LTC
- **Currency**: Indian Rupees (₹)
- **Data Tracked**: Price in USD/INR, total value, 24h/7d/30d changes
- **History**: Last 90 days stored automatically

## 🎯 Email Report Includes

✅ Current portfolio value (2,000 LTC in ₹)
✅ LTC price in USD and INR
✅ USD to INR conversion rate
✅ 24-hour, 7-day, and 30-day price changes
✅ Historical statistics (average, high, low)
✅ Intelligent analysis and insights
✅ Beautiful HTML formatting

## 🔍 Monitoring

- **Logs**: Check Vercel Dashboard → Functions → Logs
- **Manual Trigger**: Visit `/api/cron` endpoint anytime
- **Test Mode**: Visit `/api/test-email` for testing without saving data

## 🆘 Troubleshooting

### Emails Not Sending
- Verify Gmail App Password is correct (16 characters, no spaces)
- Ensure 2-Step Verification is enabled on Gmail
- Check Vercel function logs for error messages
- Try the test endpoint first

### Price Data Issues
- CoinGecko API has rate limits (50 calls/minute free tier)
- Check API status: https://status.coingecko.com/

### Cron Not Running
- Verify your external cron service is active
- Check the logs in your cron service dashboard
- Ensure the URL is exactly: `https://agentic-3838725e.vercel.app/api/cron`

## 📝 API Endpoints

- `GET /api/cron` - Main endpoint (tracks price + sends email)
- `GET /api/test-email` - Test email without saving data
- Home page: Interactive dashboard with manual triggers

## 🚀 Next Steps

1. Configure environment variables in Vercel ⬆️
2. Set up external cron job (Option A) or upgrade Vercel (Option B)
3. Test email functionality
4. Sit back and receive daily reports! 📧

---

**Deployed**: ✅
**URL**: https://agentic-3838725e.vercel.app
**Email**: sweyjotdhillon@gmail.com
**Schedule**: Daily at 4:00 PM IST
