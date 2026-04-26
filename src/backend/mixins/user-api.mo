import List "mo:core/List";
import Map "mo:core/Map";
import UserLib "../lib/user";
import ReferralLib "../lib/referral";
import Types "../types/user";
import ReferralTypes "../types/referral";
import Common "../types/common";

mixin (
  users : Map.Map<Common.UserId, Types.UserInternal>,
  nextUserId : [var Nat],
  referrals : List.List<ReferralTypes.Referral>,
) {
  public shared ({ caller }) func registerUser(input : Types.RegisterInput) : async Types.User {
    let user = UserLib.registerUser(users, caller, input, nextUserId[0]);
    nextUserId[0] += 1;
    // If a valid referral code was provided, create a pending referral record
    switch (input.referralCode) {
      case null {};
      case (?code) {
        let referrerId = UserLib.findUserByReferralCode(users, code);
        switch (referrerId) {
          case null {};
          case (?rid) {
            ReferralLib.createReferral(referrals, rid, caller, 5000) // ₹50 bonus
          };
        }
      };
    };
    user
  };

  public shared query ({ caller }) func getMyProfile() : async ?Types.User {
    UserLib.getUser(users, caller)
  };

  public shared query func getUserProfile(userId : Common.UserId) : async ?Types.User {
    UserLib.getUser(users, userId)
  };

  public shared ({ caller }) func updateProfile(
    gameUID : Text,
    inGameName : Text,
    avatarUrl : Text,
  ) : async Bool {
    UserLib.updateProfile(users, caller, gameUID, inGameName, avatarUrl)
  };
};
