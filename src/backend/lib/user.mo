import Array "mo:core/Array";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Types "../types/user";
import Common "../types/common";

module {
  public type UserId = Common.UserId;
  public type UserInternal = Types.UserInternal;
  public type User = Types.User;
  public type RegisterInput = Types.RegisterInput;
  public type AchievementBadge = Types.AchievementBadge;

  let XP_PER_LEVEL : Nat = 100;
  let _REFERRAL_BONUS : Int = 5000; // paise = ₹50

  // Badge milestone XP thresholds
  let BADGE_MILESTONES : [(Nat, Text, Text)] = [
    (100, "newcomer", "Newcomer"),
    (500, "warrior", "Warrior"),
    (1000, "veteran", "Veteran"),
    (2500, "champion", "Champion"),
    (5000, "legend", "Legend"),
  ];

  public func toPublic(u : UserInternal) : User {
    {
      id = u.id;
      gameUID = u.gameUID;
      inGameName = u.inGameName;
      avatarUrl = u.avatarUrl;
      level = u.level;
      xp = u.xp;
      totalKills = u.totalKills;
      matchesPlayed = u.matchesPlayed;
      wins = u.wins;
      totalEarnings = u.totalEarnings;
      winRate = u.winRate;
      avgKills = u.avgKills;
      referralCode = u.referralCode;
      referredBy = u.referredBy;
      badges = u.badges;
    }
  };

  public func generateReferralCode(userId : UserId) : Text {
    // Simple: take first 8 chars of principal text
    let raw = userId.toText();
    let chars = raw.toArray();
    let len = chars.size();
    if (len <= 8) {
      raw
    } else {
      // take last 8 alphanumeric chars (principal format ends with check-digits)
      let slice = chars.sliceToArray(len - 8, len);
      Text.fromArray(slice)
    }
  };

  public func registerUser(
    users : Map.Map<UserId, UserInternal>,
    caller : UserId,
    input : RegisterInput,
    _nextId : Nat,
  ) : User {
    if (users.containsKey(caller)) {
      Runtime.trap("User already registered")
    };
    let refCode = generateReferralCode(caller);
    let referredBy : ?UserId = switch (input.referralCode) {
      case null null;
      case (?code) {
        // Find the user whose referral code matches
        var found : ?UserId = null;
        users.forEach(func(uid, u) {
          if (u.referralCode == code) {
            found := ?uid
          }
        });
        found
      };
    };
    let newUser : UserInternal = {
      id = caller;
      var gameUID = input.gameUID;
      var inGameName = input.inGameName;
      var avatarUrl = input.avatarUrl;
      var level = 1;
      var xp = 0;
      var totalKills = 0;
      var matchesPlayed = 0;
      var wins = 0;
      var totalEarnings = 0;
      var winRate = 0.0;
      var avgKills = 0.0;
      referralCode = refCode;
      var referredBy = referredBy;
      var badges = [];
    };
    users.add(caller, newUser);
    toPublic(newUser)
  };

  public func getUser(
    users : Map.Map<UserId, UserInternal>,
    userId : UserId,
  ) : ?User {
    switch (users.get(userId)) {
      case null null;
      case (?u) ?toPublic(u);
    }
  };

  public func updateProfile(
    users : Map.Map<UserId, UserInternal>,
    caller : UserId,
    gameUID : Text,
    inGameName : Text,
    avatarUrl : Text,
  ) : Bool {
    switch (users.get(caller)) {
      case null false;
      case (?u) {
        u.gameUID := gameUID;
        u.inGameName := inGameName;
        u.avatarUrl := avatarUrl;
        true
      };
    }
  };

  public func addXp(
    users : Map.Map<UserId, UserInternal>,
    userId : UserId,
    xpAmount : Nat,
  ) {
    switch (users.get(userId)) {
      case null {};
      case (?u) {
        u.xp := u.xp + xpAmount;
        let newLevel = (u.xp / XP_PER_LEVEL) + 1;
        u.level := newLevel;
        // Unlock milestone badges
        for ((threshold, badgeId, badgeName) in BADGE_MILESTONES.values()) {
          if (u.xp >= threshold) {
            let alreadyHas = u.badges.any(func(b : AchievementBadge) : Bool {
              b.id == badgeId
            });
            if (not alreadyHas) {
              let badge : AchievementBadge = {
                id = badgeId;
                name = badgeName;
                unlockedAt = Time.now();
              };
              u.badges := u.badges.concat([badge]);
            }
          }
        }
      };
    }
  };

  public func unlockBadge(
    users : Map.Map<UserId, UserInternal>,
    userId : UserId,
    badge : AchievementBadge,
  ) {
    switch (users.get(userId)) {
      case null {};
      case (?u) {
        let alreadyHas = u.badges.any(func(b : AchievementBadge) : Bool {
          b.id == badge.id
        });
        if (not alreadyHas) {
          u.badges := u.badges.concat([badge])
        }
      };
    }
  };

  public func updateStats(
    users : Map.Map<UserId, UserInternal>,
    userId : UserId,
    kills : Nat,
    winnings : Int,
    isWin : Bool,
  ) {
    switch (users.get(userId)) {
      case null {};
      case (?u) {
        u.totalKills := u.totalKills + kills;
        u.matchesPlayed := u.matchesPlayed + 1;
        u.totalEarnings := u.totalEarnings + winnings;
        if (isWin) { u.wins := u.wins + 1 };
        let played = u.matchesPlayed;
        u.avgKills := u.totalKills.toFloat() / played.toFloat();
        u.winRate := u.wins.toFloat() / played.toFloat();
      };
    }
  };

  // Find userId by referral code
  public func findUserByReferralCode(
    users : Map.Map<UserId, UserInternal>,
    code : Text,
  ) : ?UserId {
    var found : ?UserId = null;
    users.forEach(func(uid, u) {
      if (u.referralCode == code) {
        found := ?uid
      }
    });
    found
  };
};
