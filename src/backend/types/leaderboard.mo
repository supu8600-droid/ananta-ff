import Common "common";

module {
  public type UserId = Common.UserId;

  public type LeaderboardEntry = {
    rank : Nat;
    userId : UserId;
    username : Text;
    avatarUrl : Text;
    earnings : Int; // paise
    kills : Nat;
    wins : Nat;
  };

  public type LeaderboardType = { #Earnings; #Kills; #Wins };
};
