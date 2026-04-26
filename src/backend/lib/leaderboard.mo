import List "mo:core/List";
import Map "mo:core/Map";
import Types "../types/leaderboard";
import UserTypes "../types/user";
import Common "../types/common";

module {
  public type UserId = Common.UserId;
  public type LeaderboardEntry = Types.LeaderboardEntry;
  public type LeaderboardType = Types.LeaderboardType;
  public type UserInternal = UserTypes.UserInternal;

  public func getLeaderboard(
    users : Map.Map<UserId, UserInternal>,
    lbType : LeaderboardType,
    limit : Nat,
  ) : [LeaderboardEntry] {
    // Collect all users into a list
    let all = List.empty<UserInternal>();
    users.forEach(func(_uid, u) { all.add(u) });

    // Sort by the requested metric (descending)
    let sorted = all.sort(func(a : UserInternal, b : UserInternal) : { #less; #equal; #greater } {
      switch (lbType) {
        case (#Earnings) {
          if (a.totalEarnings > b.totalEarnings) #less
          else if (a.totalEarnings < b.totalEarnings) #greater
          else #equal
        };
        case (#Kills) {
          if (a.totalKills > b.totalKills) #less
          else if (a.totalKills < b.totalKills) #greater
          else #equal
        };
        case (#Wins) {
          if (a.winRate > b.winRate) #less
          else if (a.winRate < b.winRate) #greater
          else #equal
        };
      }
    });

    // Take top N and assign ranks
    let entries = List.empty<LeaderboardEntry>();
    var rank = 1;
    for (u in sorted.values()) {
      if (rank <= limit) {
        entries.add({
          rank = rank;
          userId = u.id;
          username = u.inGameName;
          avatarUrl = u.avatarUrl;
          earnings = u.totalEarnings;
          kills = u.totalKills;
          wins = if (u.matchesPlayed > 0) {
            u.wins
          } else 0;
        });
        rank := rank + 1;
      }
    };
    entries.toArray()
  };
};
