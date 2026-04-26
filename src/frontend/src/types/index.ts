export type TournamentStatus = "LIVE" | "UPCOMING" | "COMPLETED";
export type RoomType = "TPP" | "FPP";
export type GameMode = "Squad" | "Duo" | "Solo";

export interface Tournament {
  id: string;
  title: string;
  gameMode: GameMode;
  map: string;
  entryFee: number;
  prizePool: number;
  perKillReward: number;
  totalSlots: number;
  joinedCount: number;
  matchStartTime: Date;
  status: TournamentStatus;
  roomType: RoomType;
  bannerUrl?: string;
}

export type TransactionType =
  | "DEPOSIT"
  | "WITHDRAW"
  | "ENTRY_FEE"
  | "WINNINGS"
  | "KILL_REWARD"
  | "REFERRAL_BONUS";
export type TransactionStatus = "PENDING" | "COMPLETED" | "FAILED";

export interface Transaction {
  id: string;
  txType: TransactionType;
  amount: number;
  status: TransactionStatus;
  createdAt: Date;
  note?: string;
}

export interface Wallet {
  balance: number;
  totalEarnings: number;
  totalWithdrawn: number;
  transactions: Transaction[];
}

export type NotificationType =
  | "MATCH_REMINDER"
  | "MATCH_RESULT"
  | "WALLET_UPDATE"
  | "SYSTEM"
  | "REFERRAL";

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

export interface UserBadge {
  id: string;
  name: string;
  iconUrl: string;
}

export interface UserProfile {
  id: string;
  gameUID: string;
  inGameName: string;
  avatarUrl?: string;
  level: number;
  xp: number;
  totalKills: number;
  matchesPlayed: number;
  totalEarnings: number;
  winRate: number;
  avgKills: number;
  referralCode: string;
  referredBy?: string;
  badges: UserBadge[];
  walletBalance: number;
}

export interface AdminPaymentConfig {
  upiId: string;
  qrCodeUrl: string;
  adminName: string;
  instructions: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  username: string;
  avatarUrl?: string;
  earnings: number;
  kills: number;
  wins: number;
}

export type LeaderboardType = "EARNINGS" | "KILLS" | "WINS";

export interface JoinedMatch {
  tournamentId: string;
  tournamentTitle: string;
  status: TournamentStatus;
  seatNumber: number;
  entryFee: number;
  kills?: number;
  placement?: number;
  winnings?: number;
}
