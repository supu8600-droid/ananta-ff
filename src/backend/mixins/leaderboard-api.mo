import Map "mo:core/Map";
import LeaderboardLib "../lib/leaderboard";
import Types "../types/leaderboard";
import UserTypes "../types/user";
import Common "../types/common";

mixin (
  users : Map.Map<Common.UserId, UserTypes.UserInternal>,
) {
  public shared query func getLeaderboard(lbType : Types.LeaderboardType, limit : Nat) : async [Types.LeaderboardEntry] {
    LeaderboardLib.getLeaderboard(users, lbType, limit)
  };
};
