import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type ReferralStatus = { #Pending; #Completed };

  public type Referral = {
    referrerId : UserId;
    referredId : UserId;
    bonusAmount : Int; // paise
    var status : ReferralStatus;
    createdAt : Timestamp;
  };

  public type ReferralPublic = {
    referrerId : UserId;
    referredId : UserId;
    bonusAmount : Int;
    status : ReferralStatus;
    createdAt : Timestamp;
  };
};
