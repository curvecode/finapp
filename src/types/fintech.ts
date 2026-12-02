export type AuthStep =
  | 'splash'
  | 'onboarding'
  | 'existing-check'
  | 'login'
  | 'register'
  | 'kyc'
  | 'link-funding'
  | 'authenticated';

export type MainTab = 'home' | 'send' | 'savings' | 'profile';
export type ActivityCategory = 'all' | 'deposit' | 'transfer' | 'bill' | 'statement';
export type FundingType = 'bank_account' | 'debit_card' | 'mobile_wallet';

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone: string;
  kyc_verified: number;
  balance: number;
  referral_code: string;
  cashback_points: number;
}

export interface FundingSource {
  id: number;
  type: FundingType;
  label: string;
  last4: string;
  is_primary: number;
}

export interface TransactionRecord {
  id: number;
  type: 'deposit' | 'transfer' | 'bill';
  title: string;
  recipient: string;
  category: string;
  amount: number;
  created_at: string;
  sync_status: 'synced' | 'queued_offline';
}

export interface CardItem {
  id: number;
  name: string;
  last4: string;
  expiry: string;
  frozen: number;
  color: string;
}

export interface BudgetItem {
  id: number;
  category: string;
  limit_amount: number;
  spent_amount: number;
}

export interface GoalItem {
  id: number;
  title: string;
  target_amount: number;
  saved_amount: number;
}

export interface NotificationItem {
  id: number;
  title: string;
  body: string;
  read: number;
  created_at: string;
}

export interface SpendingInsight {
  category: string;
  total: number;
}

export interface DbSnapshot {
  users: UserProfile[];
  funding_sources: FundingSource[];
  transactions: TransactionRecord[];
  cards: CardItem[];
  budgets: BudgetItem[];
  goals: GoalItem[];
  notifications: NotificationItem[];
}

export interface BootstrapPayload {
  storageEngine: string;
  usesOpfs: boolean;
  user: UserProfile;
  fundingSources: FundingSource[];
  transactions: TransactionRecord[];
  cards: CardItem[];
  budgets: BudgetItem[];
  goals: GoalItem[];
  notifications: NotificationItem[];
  insights: SpendingInsight[];
  snapshot: DbSnapshot;
}

export interface WorkerRequest {
  id: string;
  action:
    | 'init'
    | 'getBootstrapData'
    | 'hydrateSnapshot'
    | 'registerUser'
    | 'loginUser'
    | 'verifyKyc'
    | 'addFundingSource'
    | 'sendMoney'
    | 'syncOfflineQueue'
    | 'toggleCardFreeze'
    | 'addGoalContribution'
    | 'updateProfile'
    | 'markNotificationRead'
    | 'markAllNotificationsRead'
    | 'resetDb';
  payload?: Record<string, unknown>;
}

export interface WorkerResponse<T = unknown> {
  id: string;
  ok: boolean;
  data?: T;
  error?: string;
}
