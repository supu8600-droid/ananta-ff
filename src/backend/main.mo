import List "mo:core/List";
import Map "mo:core/Map";

import UserTypes "types/user";
import TournamentTypes "types/tournament";
import WalletTypes "types/wallet";
import ReferralTypes "types/referral";
import NotifTypes "types/notification";
import SupportTypes "types/support";
import BonusTypes "types/bonus";
import Common "types/common";

import UserApi "mixins/user-api";
import TournamentApi "mixins/tournament-api";
import WalletApi "mixins/wallet-api";
import LeaderboardApi "mixins/leaderboard-api";
import ReferralApi "mixins/referral-api";
import NotificationApi "mixins/notification-api";
import SupportApi "mixins/support-api";
import BonusApi "mixins/bonus-api";

actor {
  // ── User ──
  let users = Map.empty<Common.UserId, UserTypes.UserInternal>();
  let nextUserId : [var Nat] = [var 0];

  // ── Tournament ──
  let tournaments = Map.empty<Common.TournamentId, TournamentTypes.Tournament>();
  let tournamentJoins = List.empty<TournamentTypes.JoinedTournament>();
  let matchResults = List.empty<TournamentTypes.MatchResult>();
  let nextTournamentId : [var Nat] = [var 0];

  // ── Wallet ──
  let walletBalances = Map.empty<Common.UserId, Int>();
  let txHistory = Map.empty<Common.UserId, List.List<WalletTypes.Transaction>>();
  let addMoneyRequests = List.empty<WalletTypes.AddMoneyRequest>();
  let withdrawRequests = List.empty<WalletTypes.WithdrawRequest>();
  let nextTxId : [var Nat] = [var 0];
  let adminPaymentConfig : [var WalletTypes.AdminPaymentConfig] = [var {
    upiId = "anantaff@upi";
    qrCodeUrl = "";
    adminName = "ANANTA FF";
    instructions = "1. Scan QR code or copy UPI ID\n2. Send exact amount\n3. Upload payment screenshot below";
  }];

  // ── Referral ──
  let referrals = List.empty<ReferralTypes.Referral>();

  // ── Notification ──
  let notifications = Map.empty<Common.UserId, List.List<NotifTypes.Notification>>();
  let nextNotifId : [var Nat] = [var 0];

  // ── Support ──
  let supportTickets = List.empty<SupportTypes.SupportTicket>();
  let chatMessages = Map.empty<Common.TicketId, List.List<SupportTypes.ChatMessage>>();
  let nextTicketId : [var Nat] = [var 0];

  // ── Bonus ──
  let dailyLogins = Map.empty<Common.UserId, BonusTypes.DailyLogin>();
  let spinResults = List.empty<BonusTypes.SpinResult>();
  let promoCodes = Map.empty<Text, BonusTypes.PromoCode>();

  // ── Mixin composition ──
  include UserApi(users, nextUserId, referrals);
  include TournamentApi(
    tournaments,
    tournamentJoins,
    matchResults,
    nextTournamentId,
    walletBalances,
    txHistory,
    nextTxId,
    users,
    notifications,
    nextNotifId,
  );
  include WalletApi(
    walletBalances,
    txHistory,
    addMoneyRequests,
    withdrawRequests,
    nextTxId,
    referrals,
    notifications,
    nextNotifId,
    adminPaymentConfig,
  );
  include LeaderboardApi(users);
  include ReferralApi(referrals, walletBalances, txHistory, nextTxId);
  include NotificationApi(notifications, nextNotifId);
  include SupportApi(supportTickets, chatMessages, nextTicketId);
  include BonusApi(dailyLogins, spinResults, promoCodes, walletBalances, txHistory, nextTxId);
};
