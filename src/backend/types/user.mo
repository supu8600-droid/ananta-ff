import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type AchievementBadge = {
    id : Text;
    name : Text;
    unlockedAt : Timestamp;
  };

  // Internal type (mutable fields for in-place updates)
  public type UserInternal = {
    id : UserId;
    var gameUID : Text;
    var inGameName : Text;
    var avatarUrl : Text;
    var level : Nat;
    var xp : Nat;
    var totalKills : Nat;
    var matchesPlayed : Nat;
    var wins : Nat;
    var totalEarnings : Int; // paise
    var winRate : Float;
    var avgKills : Float;
    referralCode : Text;
    var referredBy : ?UserId;
    var badges : [AchievementBadge];
  };

  // Public (shared) type for API boundary
  public type User = {
    id : UserId;
    gameUID : Text;
    inGameName : Text;
    avatarUrl : Text;
    level : Nat;
    xp : Nat;
    totalKills : Nat;
    matchesPlayed : Nat;
    wins : Nat;
    totalEarnings : Int;
    winRate : Float;
    avgKills : Float;
    referralCode : Text;
    referredBy : ?UserId;
    badges : [AchievementBadge];
  };

  public type RegisterInput = {
    gameUID : Text;
    inGameName : Text;
    avatarUrl : Text;
    referralCode : ?Text;
  };
};
