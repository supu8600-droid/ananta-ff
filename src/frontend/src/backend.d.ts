import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ReferralPublic {
    status: ReferralStatus;
    bonusAmount: bigint;
    createdAt: Timestamp;
    referredId: UserId;
    referrerId: UserId;
}
export type Timestamp = bigint;
export interface SubmitResultInput {
    placement: bigint;
    screenshotUrl: string;
    tournamentId: TournamentId;
    kills: bigint;
}
export interface LeaderboardEntry {
    username: string;
    userId: UserId;
    rank: bigint;
    wins: bigint;
    earnings: bigint;
    avatarUrl: string;
    kills: bigint;
}
export interface WithdrawInput {
    upiId: string;
    amount: bigint;
}
export type TxId = bigint;
export interface AddMoneyRequestPublic {
    id: TxId;
    status: TransactionStatus;
    userId: UserId;
    screenshotUrl: string;
    createdAt: Timestamp;
    upiId: string;
    amount: bigint;
}
export type TicketId = bigint;
export interface Transaction {
    id: TxId;
    status: TransactionStatus;
    note: string;
    createdAt: Timestamp;
    txType: TransactionType;
    amount: bigint;
}
export interface JoinTournamentInput {
    inGameName: string;
    gameUID: string;
    tournamentId: TournamentId;
}
export interface DailyLoginPublic {
    totalRewardsClaimed: bigint;
    userId: UserId;
    lastClaimDate: Timestamp;
    currentStreak: bigint;
}
export interface RegisterInput {
    inGameName: string;
    referralCode?: string;
    gameUID: string;
    avatarUrl: string;
}
export interface ChatMessage {
    sentAt: Timestamp;
    ticketId: TicketId;
    message: string;
    senderRole: SenderRole;
    senderId: UserId;
}
export type NotifId = bigint;
export interface AchievementBadge {
    id: string;
    unlockedAt: Timestamp;
    name: string;
}
export interface SendMessageInput {
    ticketId: TicketId;
    message: string;
}
export interface TournamentInfo {
    id: TournamentId;
    map: string;
    status: TournamentStatus;
    title: string;
    joinedCount: bigint;
    roomPassword?: string;
    totalSlots: bigint;
    perKillReward: bigint;
    gameMode: GameMode;
    matchStartTime: Timestamp;
    entryFee: bigint;
    roomId?: string;
    roomType: RoomType;
    prizePool: bigint;
}
export interface NotificationPublic {
    id: NotifId;
    notifType: NotificationType;
    userId: UserId;
    createdAt: Timestamp;
    isRead: boolean;
    message: string;
}
export interface SpinResult {
    userId: UserId;
    spinAt: Timestamp;
    prize: bigint;
}
export interface JoinedTournament {
    inGameName: string;
    userId: UserId;
    joinedAt: Timestamp;
    gameUID: string;
    tournamentId: TournamentId;
    seatNumber: bigint;
}
export interface AddMoneyInput {
    screenshotUrl: string;
    upiId: string;
    amount: bigint;
}
export interface User {
    id: UserId;
    xp: bigint;
    inGameName: string;
    referralCode: string;
    badges: Array<AchievementBadge>;
    wins: bigint;
    level: bigint;
    avgKills: number;
    referredBy?: UserId;
    gameUID: string;
    avatarUrl: string;
    totalEarnings: bigint;
    matchesPlayed: bigint;
    winRate: number;
    totalKills: bigint;
}
export interface CreateTicketInput {
    subject: string;
    description: string;
}
export interface WithdrawRequestPublic {
    id: TxId;
    status: TransactionStatus;
    userId: UserId;
    createdAt: Timestamp;
    upiId: string;
    amount: bigint;
}
export type TournamentId = bigint;
export type UserId = Principal;
export interface CreateTournamentInput {
    map: string;
    title: string;
    totalSlots: bigint;
    perKillReward: bigint;
    gameMode: GameMode;
    matchStartTime: Timestamp;
    entryFee: bigint;
    roomType: RoomType;
    prizePool: bigint;
}
export interface CreatePromoInput {
    expiresAt: Timestamp;
    bonusAmount: bigint;
    code: string;
    bonusType: BonusType;
}
export interface AdminPaymentConfig {
    instructions: string;
    adminName: string;
    upiId: string;
    qrCodeUrl: string;
}
export interface WalletInfo {
    balance: bigint;
    userId: UserId;
    transactions: Array<Transaction>;
}
export interface MatchResultPublic {
    placement: bigint;
    winnings: bigint;
    userId: UserId;
    screenshotUrl: string;
    submittedAt: Timestamp;
    tournamentId: TournamentId;
    kills: bigint;
}
export interface SupportTicketPublic {
    id: TicketId;
    status: TicketStatus;
    subject: string;
    userId: UserId;
    createdAt: Timestamp;
    description: string;
    updatedAt: Timestamp;
}
export enum BonusType {
    TournamentDiscount = "TournamentDiscount",
    Wallet = "Wallet"
}
export enum GameMode {
    Duo = "Duo",
    Squad = "Squad",
    Solo = "Solo"
}
export enum LeaderboardType {
    Wins = "Wins",
    Earnings = "Earnings",
    Kills = "Kills"
}
export enum NotificationType {
    ReferralBonus = "ReferralBonus",
    Promo = "Promo",
    MatchReminder = "MatchReminder",
    ResultUpdate = "ResultUpdate",
    WalletUpdate = "WalletUpdate"
}
export enum ReferralStatus {
    Completed = "Completed",
    Pending = "Pending"
}
export enum RoomType {
    Private = "Private",
    Public = "Public"
}
export enum SenderRole {
    User = "User",
    Admin = "Admin"
}
export enum TicketStatus {
    Open = "Open",
    InProgress = "InProgress",
    Resolved = "Resolved"
}
export enum TournamentStatus {
    Live = "Live",
    Completed = "Completed",
    Upcoming = "Upcoming"
}
export enum TransactionStatus {
    Failed = "Failed",
    Approved = "Approved",
    Rejected = "Rejected",
    Completed = "Completed",
    Pending = "Pending"
}
export enum TransactionType {
    Withdraw = "Withdraw",
    Winnings = "Winnings",
    Deposit = "Deposit",
    PerKillEarning = "PerKillEarning",
    EntryFee = "EntryFee"
}
export interface backendInterface {
    approveAddMoney(requestId: TxId): Promise<void>;
    approveWithdraw(requestId: TxId): Promise<void>;
    claimDailyLogin(): Promise<bigint>;
    createPromoCode(input: CreatePromoInput): Promise<void>;
    createSupportTicket(input: CreateTicketInput): Promise<SupportTicketPublic>;
    createTournament(input: CreateTournamentInput): Promise<TournamentInfo>;
    getAddMoneyRequests(): Promise<Array<AddMoneyRequestPublic>>;
    getAdminPaymentConfig(): Promise<AdminPaymentConfig>;
    getAllTickets(): Promise<Array<SupportTicketPublic>>;
    getDailyLoginStatus(): Promise<DailyLoginPublic | null>;
    getLeaderboard(lbType: LeaderboardType, limit: bigint): Promise<Array<LeaderboardEntry>>;
    getMyJoinedTournaments(): Promise<Array<JoinedTournament>>;
    getMyNotifications(): Promise<Array<NotificationPublic>>;
    getMyProfile(): Promise<User | null>;
    getMyReferrals(): Promise<Array<ReferralPublic>>;
    getMyTickets(): Promise<Array<SupportTicketPublic>>;
    getMyWallet(): Promise<WalletInfo>;
    getSupportMessages(ticketId: TicketId): Promise<Array<ChatMessage>>;
    getTournament(id: TournamentId): Promise<TournamentInfo | null>;
    getUserProfile(userId: UserId): Promise<User | null>;
    getWithdrawRequests(): Promise<Array<WithdrawRequestPublic>>;
    joinTournament(input: JoinTournamentInput): Promise<JoinedTournament>;
    listTournaments(): Promise<Array<TournamentInfo>>;
    markAllNotificationsRead(): Promise<void>;
    markNotificationRead(notifId: NotifId): Promise<void>;
    redeemPromoCode(code: string): Promise<bigint>;
    registerUser(input: RegisterInput): Promise<User>;
    rejectAddMoney(requestId: TxId): Promise<void>;
    rejectWithdraw(requestId: TxId): Promise<void>;
    requestAddMoney(input: AddMoneyInput): Promise<AddMoneyRequestPublic>;
    requestWithdraw(input: WithdrawInput): Promise<WithdrawRequestPublic>;
    sendSupportMessage(input: SendMessageInput): Promise<ChatMessage>;
    setAdminPaymentConfig(config: AdminPaymentConfig): Promise<void>;
    setRoomDetails(id: TournamentId, roomId: string, roomPassword: string): Promise<void>;
    spin(): Promise<SpinResult>;
    submitMatchResult(input: SubmitResultInput): Promise<MatchResultPublic>;
    updateProfile(gameUID: string, inGameName: string, avatarUrl: string): Promise<boolean>;
    updateTicketStatus(ticketId: TicketId, status: TicketStatus): Promise<void>;
    updateTournamentStatus(id: TournamentId, status: TournamentStatus): Promise<void>;
}
