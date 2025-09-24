// Represents a transaction record
export interface Transaction {
  id: number;
  date: string; // ISO string from backend
  amount: number;
  card: number;
  id_merchant: number;
}

// Represents summary row from /transactions/summary
export interface Summary {
  card: number;
  total_spent: number;
  txn_count: number;
}

// Represents trend row from /transactions/trend
export interface Trend {
  day: string;
  daily_spent: number;
}
