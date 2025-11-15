import { NextRequest, NextResponse } from 'next/server';
import { fetchLTCPrice } from '@/lib/priceService';
import { addPriceRecord, getPriceHistory } from '@/lib/priceHistory';
import { sendPriceEmail } from '@/lib/emailService';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

export async function GET(request: NextRequest) {
  try {
    // Verify cron secret if provided
    const authHeader = request.headers.get('authorization');
    if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Fetch current LTC price
    const priceData = await fetchLTCPrice();

    // Create price record
    const now = new Date();
    const dateString = now.toLocaleDateString('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const record = {
      date: dateString,
      timestamp: Date.now(),
      price: priceData.ltcPriceUsd,
      priceInr: priceData.ltcPriceInr,
      totalValue: priceData.totalValue,
      usdToInr: priceData.usdToInr
    };

    // Get history before adding new record
    const history = await getPriceHistory();

    // Add to history
    await addPriceRecord(record);

    // Send email
    await sendPriceEmail(record, history);

    return NextResponse.json({
      success: true,
      message: 'Price tracked and email sent',
      data: record
    });
  } catch (error) {
    console.error('Cron job error:', error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
