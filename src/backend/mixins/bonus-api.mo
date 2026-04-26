import List "mo:core/List";
import Map "mo:core/Map";
import BonusLib "../lib/bonus";
import Types "../types/bonus";
import WalletTypes "../types/wallet";
import Common "../types/common";

mixin (
  dailyLogins : Map.Map<Common.UserId, Types.DailyLogin>,
  spinResults : List.List<Types.SpinResult>,
  promoCodes : Map.Map<Text, Types.PromoCode>,
  walletBalances : Map.Map<Common.UserId, Int>,
  txHistory : Map.Map<Common.UserId, List.List<WalletTypes.Transaction>>,
  nextTxId : [var Nat],
) {
  public shared ({ caller }) func claimDailyLogin() : async Int {
    let reward = BonusLib.claimDailyLogin(dailyLogins, walletBalances, txHistory, caller, nextTxId[0]);
    nextTxId[0] += 1;
    reward
  };

  public shared query ({ caller }) func getDailyLoginStatus() : async ?Types.DailyLoginPublic {
    BonusLib.getDailyLoginStatus(dailyLogins, caller)
  };

  public shared ({ caller }) func spin() : async Types.SpinResult {
    let result = BonusLib.spin(spinResults, walletBalances, txHistory, caller, nextTxId[0]);
    nextTxId[0] += 1;
    result
  };

  public shared ({ caller }) func createPromoCode(input : Types.CreatePromoInput) : async () {
    BonusLib.createPromoCode(promoCodes, input)
  };

  public shared ({ caller }) func redeemPromoCode(code : Text) : async Int {
    let bonus = BonusLib.redeemPromoCode(promoCodes, walletBalances, txHistory, caller, code, nextTxId[0]);
    nextTxId[0] += 1;
    bonus
  };
};
