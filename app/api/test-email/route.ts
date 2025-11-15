import { NextResponse } from 'next/server';
import { fetchLTCPrice } from '@/lib/priceService';
import { getPriceHistory } from '@/lib/priceHistory';
import { sendPriceEmail } from '@/lib/emailService';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    // Fetch current LTC price
    const priceData = await fetchLTCPrice();

    // Create test record
    const now = new Date();
    const dateString = now.toLocaleDateString('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const record = {
      date: dateString + ' (TEST)',
      timestamp: Date.now(),
      price: priceData.ltcPriceUsd,
      priceInr: priceData.ltcPriceInr,
      totalValue: priceData.totalValue,
      usdToInr: priceData.usdToInr
    };

    // Get history
    const history = await getPriceHistory();

    // Send email
    await sendPriceEmail(record, history);

    return NextResponse.json({
      success: true,
      message: 'Test email sent successfully',
      data: record
    });
  } catch (error) {
    console.error('Test email error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
