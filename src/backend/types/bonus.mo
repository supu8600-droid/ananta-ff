import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type BonusType = { #Wallet; #TournamentDiscount };

  public type DailyLogin = {
    userId : UserId;
    var lastClaimDate : Timestamp;
    var currentStreak : Nat;
    var totalRewardsClaimed : Int; // paise
  };

  public type DailyLoginPublic = {
    userId : UserId;
    lastClaimDate : Timestamp;
    currentStreak : Nat;
    totalRewardsClaimed : Int;
  };

  public type SpinResult = {
    userId : UserId;
    prize : Int; // paise
    spinAt : Timestamp;
  };

  public type PromoCode = {
    code : Text;
    bonusType : BonusType;
    bonusAmount : Int; // paise
    var usedBy : [UserId];
    expiresAt : Timestamp;
  };

  public type PromoCodePublic = {
    code : Text;
    bonusType : BonusType;
    bonusAmount : Int;
    usedBy : [UserId];
    expiresAt : Timestamp;
  };

  public type CreatePromoInput = {
    code : Text;
    bonusType : BonusType;
    bonusAmount : Int;
    expiresAt : Timestamp;
  };
};
