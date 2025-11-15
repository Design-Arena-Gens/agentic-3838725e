// Simple JSON-based storage for price history
import { promises as fs } from 'fs';
import path from 'path';

export interface PriceRecord {
  date: string;
  timestamp: number;
  price: number;
  priceInr: number;
  totalValue: number;
  usdToInr: number;
}

const DATA_FILE = path.join(process.cwd(), 'data', 'price-history.json');

export async function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data');
  try {
    await fs.mkdir(dataDir, { recursive: true });
  } catch (error) {
    // Directory might already exist
  }
}

export async function getPriceHistory(): Promise<PriceRecord[]> {
  try {
    await ensureDataDirectory();
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

export async function addPriceRecord(record: PriceRecord): Promise<void> {
  await ensureDataDirectory();
  const history = await getPriceHistory();
  history.push(record);

  // Keep only last 90 days
  const ninetyDaysAgo = Date.now() - (90 * 24 * 60 * 60 * 1000);
  const filtered = history.filter(r => r.timestamp > ninetyDaysAgo);

  await fs.writeFile(DATA_FILE, JSON.stringify(filtered, null, 2));
}

export async function getLatestRecord(): Promise<PriceRecord | null> {
  const history = await getPriceHistory();
  return history.length > 0 ? history[history.length - 1] : null;
}
