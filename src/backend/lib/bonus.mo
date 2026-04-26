import Array "mo:core/Array";
import Int "mo:core/Int";
import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/bonus";
import WalletTypes "../types/wallet";
import WalletLib "wallet";
import Common "../types/common";

module {
  public type UserId = Common.UserId;
  public type DailyLogin = Types.DailyLogin;
  public type DailyLoginPublic = Types.DailyLoginPublic;
  public type SpinResult = Types.SpinResult;
  public type PromoCode = Types.PromoCode;
  public type PromoCodePublic = Types.PromoCodePublic;
  public type CreatePromoInput = Types.CreatePromoInput;

  // One day in nanoseconds (24 * 60 * 60 * 1_000_000_000)
  let ONE_DAY_NS : Int = 86_400_000_000_000;
  // Base reward ₹10 in paise
  let BASE_DAILY_REWARD : Int = 1000;
  // Spin prize pool (paise)
  let SPIN_PRIZES : [Int] = [500, 1000, 2500, 5000, 10000, 0];

  public func toPublicDailyLogin(d : DailyLogin) : DailyLoginPublic {
    {
      userId = d.userId;
      lastClaimDate = d.lastClaimDate;
      currentStreak = d.currentStreak;
      totalRewardsClaimed = d.totalRewardsClaimed;
    }
  };

  public func toPublicPromo(p : PromoCode) : PromoCodePublic {
    {
      code = p.code;
      bonusType = p.bonusType;
      bonusAmount = p.bonusAmount;
      usedBy = p.usedBy;
      expiresAt = p.expiresAt;
    }
  };

  func isSameDay(a : Int, b : Int) : Bool {
    let dayA = a / ONE_DAY_NS;
    let dayB = b / ONE_DAY_NS;
    dayA == dayB
  };

  func isConsecutiveDay(prev : Int, now : Int) : Bool {
    let dayPrev = prev / ONE_DAY_NS;
    let dayNow = now / ONE_DAY_NS;
    dayNow == dayPrev + 1
  };

  public func claimDailyLogin(
    dailyLogins : Map.Map<UserId, DailyLogin>,
    balances : Map.Map<UserId, Int>,
    txHistory : Map.Map<UserId, List.List<WalletTypes.Transaction>>,
    caller : UserId,
    nextTxId : Nat,
  ) : Int {
    let now = Time.now();
    switch (dailyLogins.get(caller)) {
      case (?dl) {
        if (isSameDay(dl.lastClaimDate, now)) {
          Runtime.trap("Already claimed today")
        };
        let newStreak : Nat = if (isConsecutiveDay(dl.lastClaimDate, now)) {
          let s = dl.currentStreak + 1;
          if (s > 7) 1 else s
        } else 1;
        let multiplier : Int = newStreak.toInt();
        let reward = BASE_DAILY_REWARD * multiplier;
        dl.lastClaimDate := now;
        dl.currentStreak := newStreak;
        dl.totalRewardsClaimed := dl.totalRewardsClaimed + reward;
        WalletLib.credit(balances, txHistory, caller, reward, #Deposit, "Daily login reward", nextTxId);
        reward
      };
      case null {
        let reward = BASE_DAILY_REWARD; // streak = 1
        let dl : DailyLogin = {
          userId = caller;
          var lastClaimDate = now;
          var currentStreak = 1;
          var totalRewardsClaimed = reward;
        };
        dailyLogins.add(caller, dl);
        WalletLib.credit(balances, txHistory, caller, reward, #Deposit, "Daily login reward", nextTxId);
        reward
      };
    }
  };

  public func getDailyLoginStatus(
    dailyLogins : Map.Map<UserId, DailyLogin>,
    caller : UserId,
  ) : ?DailyLoginPublic {
    switch (dailyLogins.get(caller)) {
      case null null;
      case (?dl) ?toPublicDailyLogin(dl);
    }
  };

  public func spin(
    spinResults : List.List<SpinResult>,
    balances : Map.Map<UserId, Int>,
    txHistory : Map.Map<UserId, List.List<WalletTypes.Transaction>>,
    caller : UserId,
    nextTxId : Nat,
  ) : SpinResult {
    let now = Time.now();
    // Check one spin per day
    let lastSpin = spinResults.find(func(r : SpinResult) : Bool {
      Principal.equal(r.userId, caller)
    });
    switch (lastSpin) {
      case (?r) {
        if (isSameDay(r.spinAt, now)) {
          Runtime.trap("Already spun today")
        }
      };
      case null {};
    };
    // Pick random prize using time-based seed
    let seed : Nat = Int.abs(now) % SPIN_PRIZES.size();
    let prize = SPIN_PRIZES[seed];
    let result : SpinResult = {
      userId = caller;
      prize = prize;
      spinAt = now;
    };
    spinResults.add(result);
    if (prize > 0) {
      WalletLib.credit(balances, txHistory, caller, prize, #Deposit, "Spin & Win reward", nextTxId)
    };
    result
  };

  public func createPromoCode(
    promoCodes : Map.Map<Text, PromoCode>,
    input : CreatePromoInput,
  ) {
    if (promoCodes.containsKey(input.code)) {
      Runtime.trap("Promo code already exists")
    };
    let promo : PromoCode = {
      code = input.code;
      bonusType = input.bonusType;
      bonusAmount = input.bonusAmount;
      var usedBy = [];
      expiresAt = input.expiresAt;
    };
    promoCodes.add(input.code, promo)
  };

  public func redeemPromoCode(
    promoCodes : Map.Map<Text, PromoCode>,
    balances : Map.Map<UserId, Int>,
    txHistory : Map.Map<UserId, List.List<WalletTypes.Transaction>>,
    caller : UserId,
    code : Text,
    nextTxId : Nat,
  ) : Int {
    let promo = switch (promoCodes.get(code)) {
      case null Runtime.trap("Invalid promo code");
      case (?p) p;
    };
    let now = Time.now();
    if (now > promo.expiresAt) {
      Runtime.trap("Promo code expired")
    };
    // Check if already used by caller
    let alreadyUsed = promo.usedBy.any(func(uid : UserId) : Bool {
      Principal.equal(uid, caller)
    });
    if (alreadyUsed) {
      Runtime.trap("Promo code already used")
    };
    promo.usedBy := promo.usedBy.concat([caller]);
    WalletLib.credit(balances, txHistory, caller, promo.bonusAmount, #Deposit, "Promo code: " # code, nextTxId);
    promo.bonusAmount
  };
};
