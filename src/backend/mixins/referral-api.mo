import List "mo:core/List";
import Map "mo:core/Map";
import ReferralLib "../lib/referral";
import Types "../types/referral";
import WalletTypes "../types/wallet";
import Common "../types/common";

mixin (
  referrals : List.List<Types.Referral>,
  walletBalances : Map.Map<Common.UserId, Int>,
  txHistory : Map.Map<Common.UserId, List.List<WalletTypes.Transaction>>,
  nextTxId : [var Nat],
) {
  public shared query ({ caller }) func getMyReferrals() : async [Types.ReferralPublic] {
    ReferralLib.getMyReferrals(referrals, caller)
  };
};
