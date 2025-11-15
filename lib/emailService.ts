import nodemailer from 'nodemailer';
import { PriceRecord } from './priceHistory';

export async function sendPriceEmail(
  currentRecord: PriceRecord,
  history: PriceRecord[]
): Promise<void> {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_APP_PASSWORD,
    },
  });

  const emailHtml = generateEmailHtml(currentRecord, history);

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.TARGET_EMAIL || 'sweyjotdhillon@gmail.com',
    subject: `LTC Daily Report - ${currentRecord.date} | ₹${formatNumber(currentRecord.totalValue)}`,
    html: emailHtml,
  });
}

function generateEmailHtml(current: PriceRecord, history: PriceRecord[]): string {
  const yesterday = history.length > 0 ? history[history.length - 1] : null;
  const lastWeek = history.find(r => {
    const daysDiff = (current.timestamp - r.timestamp) / (1000 * 60 * 60 * 24);
    return daysDiff >= 6 && daysDiff <= 8;
  });
  const lastMonth = history.find(r => {
    const daysDiff = (current.timestamp - r.timestamp) / (1000 * 60 * 60 * 24);
    return daysDiff >= 28 && daysDiff <= 32;
  });

  const yesterdayChange = yesterday
    ? ((current.totalValue - yesterday.totalValue) / yesterday.totalValue) * 100
    : 0;
  const weekChange = lastWeek
    ? ((current.totalValue - lastWeek.totalValue) / lastWeek.totalValue) * 100
    : 0;
  const monthChange = lastMonth
    ? ((current.totalValue - lastMonth.totalValue) / lastMonth.totalValue) * 100
    : 0;

  // Calculate statistics
  const allValues = history.map(r => r.totalValue);
  const avgValue = allValues.length > 0
    ? allValues.reduce((a, b) => a + b, 0) / allValues.length
    : current.totalValue;
  const maxValue = allValues.length > 0 ? Math.max(...allValues) : current.totalValue;
  const minValue = allValues.length > 0 ? Math.min(...allValues) : current.totalValue;

  return `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      background-color: #f5f5f5;
    }
    .container {
      background-color: white;
      border-radius: 12px;
      padding: 30px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    .header {
      text-align: center;
      border-bottom: 3px solid #345d9d;
      padding-bottom: 20px;
      margin-bottom: 30px;
    }
    .header h1 {
      color: #345d9d;
      margin: 0;
      font-size: 28px;
    }
    .date {
      color: #666;
      font-size: 14px;
      margin-top: 5px;
    }
    .main-value {
      background: linear-gradient(135deg, #345d9d 0%, #5b7db1 100%);
      color: white;
      padding: 30px;
      border-radius: 10px;
      text-align: center;
      margin-bottom: 30px;
    }
    .main-value .label {
      font-size: 14px;
      opacity: 0.9;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .main-value .value {
      font-size: 42px;
      font-weight: bold;
      margin: 10px 0;
    }
    .main-value .details {
      font-size: 14px;
      opacity: 0.9;
      margin-top: 10px;
    }
    .section {
      margin-bottom: 30px;
    }
    .section h2 {
      color: #345d9d;
      font-size: 20px;
      margin-bottom: 15px;
      border-bottom: 2px solid #e0e0e0;
      padding-bottom: 8px;
    }
    .change-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
      margin-bottom: 20px;
    }
    .change-card {
      background-color: #f9f9f9;
      padding: 20px;
      border-radius: 8px;
      border-left: 4px solid #ccc;
    }
    .change-card.positive {
      border-left-color: #4caf50;
      background-color: #f1f8f4;
    }
    .change-card.negative {
      border-left-color: #f44336;
      background-color: #fef1f0;
    }
    .change-card .period {
      font-size: 12px;
      color: #666;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .change-card .amount {
      font-size: 24px;
      font-weight: bold;
      margin: 8px 0;
    }
    .change-card .percentage {
      font-size: 16px;
      font-weight: 600;
    }
    .positive .percentage {
      color: #4caf50;
    }
    .negative .percentage {
      color: #f44336;
    }
    .stats-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 15px;
    }
    .stats-table td {
      padding: 12px;
      border-bottom: 1px solid #e0e0e0;
    }
    .stats-table td:first-child {
      font-weight: 600;
      color: #555;
      width: 40%;
    }
    .stats-table td:last-child {
      text-align: right;
      color: #333;
    }
    .footer {
      text-align: center;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 2px solid #e0e0e0;
      color: #666;
      font-size: 12px;
    }
    .chart-text {
      background-color: #f9f9f9;
      padding: 15px;
      border-radius: 6px;
      font-size: 13px;
      color: #555;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>📊 Litecoin Daily Report</h1>
      <div class="date">${current.date} • 4:00 PM IST</div>
    </div>

    <div class="main-value">
      <div class="label">Total Portfolio Value (2,000 LTC)</div>
      <div class="value">₹${formatNumber(current.totalValue)}</div>
      <div class="details">
        LTC Price: ₹${formatNumber(current.priceInr)} |
        USD Rate: ₹${current.usdToInr.toFixed(2)} |
        LTC/USD: $${current.price.toFixed(2)}
      </div>
    </div>

    <div class="section">
      <h2>📈 Price Changes</h2>
      <div class="change-grid">
        ${generateChangeCard('24 Hours', yesterday, current)}
        ${generateChangeCard('7 Days', lastWeek, current)}
        ${generateChangeCard('30 Days', lastMonth, current)}
      </div>
    </div>

    <div class="section">
      <h2>📉 Historical Statistics (Last ${history.length} Days)</h2>
      <table class="stats-table">
        <tr>
          <td>Current Value</td>
          <td>₹${formatNumber(current.totalValue)}</td>
        </tr>
        <tr>
          <td>Average Value</td>
          <td>₹${formatNumber(avgValue)}</td>
        </tr>
        <tr>
          <td>Highest Value</td>
          <td>₹${formatNumber(maxValue)}</td>
        </tr>
        <tr>
          <td>Lowest Value</td>
          <td>₹${formatNumber(minValue)}</td>
        </tr>
        <tr>
          <td>Range</td>
          <td>₹${formatNumber(maxValue - minValue)}</td>
        </tr>
      </table>
    </div>

    <div class="section">
      <h2>💡 Summary</h2>
      <div class="chart-text">
        ${generateSummary(current, yesterday, weekChange, monthChange, avgValue)}
      </div>
    </div>

    <div class="footer">
      <p>This is an automated report generated at 4:00 PM IST daily.</p>
      <p>Data source: CoinGecko API • Currency: Indian Rupees (INR)</p>
    </div>
  </div>
</body>
</html>
  `;
}

function generateChangeCard(period: string, oldRecord: PriceRecord | null | undefined, current: PriceRecord): string {
  if (!oldRecord) {
    return `
      <div class="change-card">
        <div class="period">${period}</div>
        <div class="amount">—</div>
        <div class="percentage">No data</div>
      </div>
    `;
  }

  const change = current.totalValue - oldRecord.totalValue;
  const changePercent = ((change / oldRecord.totalValue) * 100);
  const isPositive = change >= 0;
  const arrow = isPositive ? '↑' : '↓';

  return `
    <div class="change-card ${isPositive ? 'positive' : 'negative'}">
      <div class="period">${period}</div>
      <div class="amount">₹${formatNumber(Math.abs(change))}</div>
      <div class="percentage">${arrow} ${Math.abs(changePercent).toFixed(2)}%</div>
    </div>
  `;
}

function generateSummary(
  current: PriceRecord,
  yesterday: PriceRecord | null,
  weekChange: number,
  monthChange: number,
  avgValue: number
): string {
  const parts: string[] = [];

  if (yesterday) {
    const dayChange = ((current.totalValue - yesterday.totalValue) / yesterday.totalValue) * 100;
    if (Math.abs(dayChange) > 5) {
      parts.push(`<strong>Notable Movement:</strong> Your portfolio ${dayChange > 0 ? 'gained' : 'lost'} ${Math.abs(dayChange).toFixed(2)}% in the last 24 hours.`);
    } else {
      parts.push(`<strong>Stable Market:</strong> Your portfolio changed by ${dayChange > 0 ? '+' : ''}${dayChange.toFixed(2)}% in the last 24 hours.`);
    }
  }

  if (current.totalValue > avgValue) {
    const diffPercent = ((current.totalValue - avgValue) / avgValue) * 100;
    parts.push(`<strong>Above Average:</strong> Current value is ${diffPercent.toFixed(2)}% higher than the historical average.`);
  } else {
    const diffPercent = ((avgValue - current.totalValue) / avgValue) * 100;
    parts.push(`<strong>Below Average:</strong> Current value is ${diffPercent.toFixed(2)}% lower than the historical average.`);
  }

  if (Math.abs(weekChange) > 10) {
    parts.push(`<strong>Weekly Trend:</strong> Significant ${weekChange > 0 ? 'upward' : 'downward'} movement of ${Math.abs(weekChange).toFixed(2)}% over the past week.`);
  }

  return parts.join(' ');
}

function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
}
