import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import WalletLib "../lib/wallet";
import ReferralLib "../lib/referral";
import NotifLib "../lib/notification";
import Types "../types/wallet";
import ReferralTypes "../types/referral";
import NotifTypes "../types/notification";
import Common "../types/common";

mixin (
  walletBalances : Map.Map<Common.UserId, Int>,
  txHistory : Map.Map<Common.UserId, List.List<Types.Transaction>>,
  addMoneyRequests : List.List<Types.AddMoneyRequest>,
  withdrawRequests : List.List<Types.WithdrawRequest>,
  nextTxId : [var Nat],
  referrals : List.List<ReferralTypes.Referral>,
  notifications : Map.Map<Common.UserId, List.List<NotifTypes.Notification>>,
  nextNotifId : [var Nat],
  adminPaymentConfig : [var Types.AdminPaymentConfig],
) {
  public shared query ({ caller }) func getMyWallet() : async Types.WalletInfo {
    WalletLib.getWallet(walletBalances, txHistory, caller)
  };

  public shared ({ caller }) func requestAddMoney(input : Types.AddMoneyInput) : async Types.AddMoneyRequestPublic {
    let req = WalletLib.requestAddMoney(addMoneyRequests, caller, input, nextTxId[0]);
    nextTxId[0] += 1;
    req
  };

  public shared ({ caller }) func requestWithdraw(input : Types.WithdrawInput) : async Types.WithdrawRequestPublic {
    let req = WalletLib.requestWithdraw(
      withdrawRequests,
      walletBalances,
      txHistory,
      caller,
      input,
      nextTxId[0],
      nextTxId[0] + 1,
    );
    nextTxId[0] += 2;
    // Notify user
    NotifLib.sendNotification(
      notifications,
      caller,
      #WalletUpdate,
      "Withdrawal request submitted: ₹" # debug_show(input.amount / 100),
      nextNotifId[0],
    );
    nextNotifId[0] += 1;
    req
  };

  public shared ({ caller }) func approveAddMoney(requestId : Common.TxId) : async () {
    // Find the request to get userId before approval
    let reqOpt = addMoneyRequests.find(func(r : Types.AddMoneyRequest) : Bool {
      r.id == requestId
    });
    let userId = switch (reqOpt) {
      case null Runtime.trap("Request not found");
      case (?r) r.userId;
    };
    WalletLib.approveAddMoney(addMoneyRequests, walletBalances, txHistory, requestId, nextTxId[0]);
    nextTxId[0] += 1;
    // Complete any pending referral for this user (first deposit trigger)
    ReferralLib.completeReferral(referrals, walletBalances, txHistory, userId, nextTxId[0]);
    nextTxId[0] += 1;
    // Notify user
    NotifLib.sendNotification(
      notifications,
      userId,
      #WalletUpdate,
      "Add money request approved. Wallet credited.",
      nextNotifId[0],
    );
    nextNotifId[0] += 1;
  };

  public shared ({ caller }) func rejectAddMoney(requestId : Common.TxId) : async () {
    let reqOpt = addMoneyRequests.find(func(r : Types.AddMoneyRequest) : Bool {
      r.id == requestId
    });
    let userId = switch (reqOpt) {
      case null Runtime.trap("Request not found");
      case (?r) r.userId;
    };
    WalletLib.rejectAddMoney(addMoneyRequests, requestId);
    NotifLib.sendNotification(
      notifications,
      userId,
      #WalletUpdate,
      "Add money request rejected. Please try again.",
      nextNotifId[0],
    );
    nextNotifId[0] += 1;
  };

  public shared ({ caller }) func approveWithdraw(requestId : Common.TxId) : async () {
    let reqOpt = withdrawRequests.find(func(r : Types.WithdrawRequest) : Bool {
      r.id == requestId
    });
    let userId = switch (reqOpt) {
      case null Runtime.trap("Request not found");
      case (?r) r.userId;
    };
    WalletLib.approveWithdraw(withdrawRequests, requestId);
    NotifLib.sendNotification(
      notifications,
      userId,
      #WalletUpdate,
      "Withdrawal approved and processed.",
      nextNotifId[0],
    );
    nextNotifId[0] += 1;
  };

  public shared ({ caller }) func rejectWithdraw(requestId : Common.TxId) : async () {
    let reqOpt = withdrawRequests.find(func(r : Types.WithdrawRequest) : Bool {
      r.id == requestId
    });
    let userId = switch (reqOpt) {
      case null Runtime.trap("Request not found");
      case (?r) r.userId;
    };
    WalletLib.rejectWithdraw(withdrawRequests, walletBalances, txHistory, requestId, nextTxId[0]);
    nextTxId[0] += 1;
    NotifLib.sendNotification(
      notifications,
      userId,
      #WalletUpdate,
      "Withdrawal rejected. Amount refunded to wallet.",
      nextNotifId[0],
    );
    nextNotifId[0] += 1;
  };

  public shared query ({ caller }) func getAddMoneyRequests() : async [Types.AddMoneyRequestPublic] {
    addMoneyRequests.map<Types.AddMoneyRequest, Types.AddMoneyRequestPublic>(
      func(r) { WalletLib.toPublicAddMoney(r) }
    ).toArray()
  };

  public shared query ({ caller }) func getWithdrawRequests() : async [Types.WithdrawRequestPublic] {
    withdrawRequests.map<Types.WithdrawRequest, Types.WithdrawRequestPublic>(
      func(r) { WalletLib.toPublicWithdraw(r) }
    ).toArray()
  };

  public shared query func getAdminPaymentConfig() : async Types.AdminPaymentConfig {
    adminPaymentConfig[0]
  };

  public shared ({ caller }) func setAdminPaymentConfig(config : Types.AdminPaymentConfig) : async () {
    adminPaymentConfig[0] := config
  };
};
