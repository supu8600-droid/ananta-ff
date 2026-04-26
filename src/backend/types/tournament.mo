import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type TournamentId = Common.TournamentId;

  public type GameMode = { #Solo; #Duo; #Squad };
  public type TournamentStatus = { #Upcoming; #Live; #Completed };
  public type RoomType = { #Public; #Private };

  public type Tournament = {
    id : TournamentId;
    title : Text;
    gameMode : GameMode;
    map : Text;
    entryFee : Int;   // paise
    prizePool : Int;  // paise
    perKillReward : Int; // paise
    totalSlots : Nat;
    var joinedCount : Nat;
    matchStartTime : Timestamp;
    var status : TournamentStatus;
    roomType : RoomType;
    var roomId : ?Text;
    var roomPassword : ?Text;
  };

  // Public (shared) type
  public type TournamentInfo = {
    id : TournamentId;
    title : Text;
    gameMode : GameMode;
    map : Text;
    entryFee : Int;
    prizePool : Int;
    perKillReward : Int;
    totalSlots : Nat;
    joinedCount : Nat;
    matchStartTime : Timestamp;
    status : TournamentStatus;
    roomType : RoomType;
    roomId : ?Text;       // null until 10 min before start
    roomPassword : ?Text; // null until 10 min before start
  };

  public type JoinedTournament = {
    userId : UserId;
    tournamentId : TournamentId;
    seatNumber : Nat;
    gameUID : Text;
    inGameName : Text;
    joinedAt : Timestamp;
  };

  public type MatchResult = {
    userId : UserId;
    tournamentId : TournamentId;
    var screenshotUrl : Text;
    var kills : Nat;
    var placement : Nat;
    var winnings : Int; // paise
    submittedAt : Timestamp;
  };

  public type MatchResultPublic = {
    userId : UserId;
    tournamentId : TournamentId;
    screenshotUrl : Text;
    kills : Nat;
    placement : Nat;
    winnings : Int;
    submittedAt : Timestamp;
  };

  public type CreateTournamentInput = {
    title : Text;
    gameMode : GameMode;
    map : Text;
    entryFee : Int;
    prizePool : Int;
    perKillReward : Int;
    totalSlots : Nat;
    matchStartTime : Timestamp;
    roomType : RoomType;
  };

  public type JoinTournamentInput = {
    tournamentId : TournamentId;
    gameUID : Text;
    inGameName : Text;
  };

  public type SubmitResultInput = {
    tournamentId : TournamentId;
    screenshotUrl : Text;
    kills : Nat;
    placement : Nat;
  };
};
