import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Types "../types/referral";
import WalletTypes "../types/wallet";
import WalletLib "wallet";
import Common "../types/common";

module {
  public type UserId = Common.UserId;
  public type Referral = Types.Referral;
  public type ReferralPublic = Types.ReferralPublic;

  let _REFERRAL_BONUS : Int = 5000; // ₹50 in paise

  public func toPublic(r : Referral) : ReferralPublic {
    {
      referrerId = r.referrerId;
      referredId = r.referredId;
      bonusAmount = r.bonusAmount;
      status = r.status;
      createdAt = r.createdAt;
    }
  };

  public func createReferral(
    referrals : List.List<Referral>,
    referrerId : UserId,
    referredId : UserId,
    bonusAmount : Int,
  ) {
    // Check if referral already exists
    let exists = referrals.find(func(r : Referral) : Bool {
      Principal.equal(r.referredId, referredId)
    });
    switch (exists) {
      case (?_) {}; // Already tracked
      case null {
        let ref : Referral = {
          referrerId = referrerId;
          referredId = referredId;
          bonusAmount = bonusAmount;
          var status = #Pending;
          createdAt = Time.now();
        };
        referrals.add(ref)
      };
    }
  };

  public func completeReferral(
    referrals : List.List<Referral>,
    balances : Map.Map<UserId, Int>,
    txHistory : Map.Map<UserId, List.List<WalletTypes.Transaction>>,
    referredId : UserId,
    nextTxId : Nat,
  ) {
    // Find pending referral for this referred user
    let refOpt = referrals.find(func(r : Referral) : Bool {
      Principal.equal(r.referredId, referredId) and r.status == #Pending
    });
    switch (refOpt) {
      case null {}; // No pending referral
      case (?ref) {
        ref.status := #Completed;
        // Credit referrer
        WalletLib.credit(
          balances,
          txHistory,
          ref.referrerId,
          ref.bonusAmount,
          #Deposit,
          "Referral bonus",
          nextTxId,
        )
      };
    }
  };

  public func getMyReferrals(
    referrals : List.List<Referral>,
    userId : UserId,
  ) : [ReferralPublic] {
    referrals.filter(func(r : Referral) : Bool {
      Principal.equal(r.referrerId, userId)
    }).map<Referral, ReferralPublic>(func(r) { toPublic(r) }).toArray()
  };
};
