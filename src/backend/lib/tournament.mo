import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/tournament";
import Common "../types/common";

module {
  public type UserId = Common.UserId;
  public type TournamentId = Common.TournamentId;
  public type Tournament = Types.Tournament;
  public type TournamentInfo = Types.TournamentInfo;
  public type JoinedTournament = Types.JoinedTournament;
  public type MatchResult = Types.MatchResult;
  public type MatchResultPublic = Types.MatchResultPublic;
  public type CreateTournamentInput = Types.CreateTournamentInput;
  public type JoinTournamentInput = Types.JoinTournamentInput;
  public type SubmitResultInput = Types.SubmitResultInput;

  // 10 minutes in nanoseconds (10 * 60 * 1_000_000_000)
  let TEN_MINUTES_NS : Int = 600_000_000_000;

  public func toPublic(t : Tournament) : TournamentInfo {
    let now = Time.now();
    let showRoom = now >= t.matchStartTime - TEN_MINUTES_NS;
    {
      id = t.id;
      title = t.title;
      gameMode = t.gameMode;
      map = t.map;
      entryFee = t.entryFee;
      prizePool = t.prizePool;
      perKillReward = t.perKillReward;
      totalSlots = t.totalSlots;
      joinedCount = t.joinedCount;
      matchStartTime = t.matchStartTime;
      status = t.status;
      roomType = t.roomType;
      roomId = if (showRoom) t.roomId else null;
      roomPassword = if (showRoom) t.roomPassword else null;
    }
  };

  public func createTournament(
    tournaments : Map.Map<TournamentId, Tournament>,
    input : CreateTournamentInput,
    nextId : Nat,
  ) : TournamentInfo {
    let t : Tournament = {
      id = nextId;
      title = input.title;
      gameMode = input.gameMode;
      map = input.map;
      entryFee = input.entryFee;
      prizePool = input.prizePool;
      perKillReward = input.perKillReward;
      totalSlots = input.totalSlots;
      var joinedCount = 0;
      matchStartTime = input.matchStartTime;
      var status = #Upcoming;
      roomType = input.roomType;
      var roomId = null;
      var roomPassword = null;
    };
    tournaments.add(nextId, t);
    toPublic(t)
  };

  public func listTournaments(
    tournaments : Map.Map<TournamentId, Tournament>,
  ) : [TournamentInfo] {
    let results = List.empty<TournamentInfo>();
    tournaments.forEach(func(_id, t) {
      results.add(toPublic(t))
    });
    results.toArray()
  };

  public func getTournament(
    tournaments : Map.Map<TournamentId, Tournament>,
    id : TournamentId,
  ) : ?TournamentInfo {
    switch (tournaments.get(id)) {
      case null null;
      case (?t) ?toPublic(t);
    }
  };

  public func joinTournament(
    tournaments : Map.Map<TournamentId, Tournament>,
    joins : List.List<JoinedTournament>,
    caller : UserId,
    input : JoinTournamentInput,
  ) : JoinedTournament {
    let t = switch (tournaments.get(input.tournamentId)) {
      case null Runtime.trap("Tournament not found");
      case (?t) t;
    };
    if (t.status != #Upcoming) {
      Runtime.trap("Tournament is not open for joining")
    };
    if (t.joinedCount >= t.totalSlots) {
      Runtime.trap("Tournament is full")
    };
    // Check duplicate join
    let alreadyJoined = joins.find(func(j : JoinedTournament) : Bool {
      Principal.equal(j.userId, caller) and j.tournamentId == input.tournamentId
    });
    switch (alreadyJoined) {
      case (?_) Runtime.trap("Already joined this tournament");
      case null {};
    };
    let seatNumber = t.joinedCount + 1;
    t.joinedCount := seatNumber;
    let join : JoinedTournament = {
      userId = caller;
      tournamentId = input.tournamentId;
      seatNumber = seatNumber;
      gameUID = input.gameUID;
      inGameName = input.inGameName;
      joinedAt = Time.now();
    };
    joins.add(join);
    join
  };

  public func submitResult(
    tournaments : Map.Map<TournamentId, Tournament>,
    results : List.List<MatchResult>,
    caller : UserId,
    input : SubmitResultInput,
  ) : MatchResultPublic {
    let t = switch (tournaments.get(input.tournamentId)) {
      case null Runtime.trap("Tournament not found");
      case (?t) t;
    };
    // Prevent duplicate submission
    let existing = results.find(func(r : MatchResult) : Bool {
      Principal.equal(r.userId, caller) and r.tournamentId == input.tournamentId
    });
    switch (existing) {
      case (?_) Runtime.trap("Result already submitted");
      case null {};
    };
    // Calculate winnings: per kill reward * kills + placement prize
    // Placement prize: rank 1 = 30% of prizePool, rank 2 = 20%, rank 3 = 10%, rest = 0
    let placementPrize : Int = if (input.placement == 1) {
      t.prizePool * 30 / 100
    } else if (input.placement == 2) {
      t.prizePool * 20 / 100
    } else if (input.placement == 3) {
      t.prizePool * 10 / 100
    } else {
      0
    };
    let winnings : Int = t.perKillReward * input.kills.toInt() + placementPrize;
    let result : MatchResult = {
      userId = caller;
      tournamentId = input.tournamentId;
      var screenshotUrl = input.screenshotUrl;
      var kills = input.kills;
      var placement = input.placement;
      var winnings = winnings;
      submittedAt = Time.now();
    };
    results.add(result);
    toPublicResult(result)
  };

  public func toPublicResult(r : MatchResult) : MatchResultPublic {
    {
      userId = r.userId;
      tournamentId = r.tournamentId;
      screenshotUrl = r.screenshotUrl;
      kills = r.kills;
      placement = r.placement;
      winnings = r.winnings;
      submittedAt = r.submittedAt;
    }
  };

  public func getMyJoinedTournaments(
    joins : List.List<JoinedTournament>,
    caller : UserId,
  ) : [JoinedTournament] {
    joins.filter(func(j : JoinedTournament) : Bool {
      Principal.equal(j.userId, caller)
    }).toArray()
  };

  public func setRoomDetails(
    tournaments : Map.Map<TournamentId, Tournament>,
    id : TournamentId,
    roomId : Text,
    roomPassword : Text,
  ) {
    switch (tournaments.get(id)) {
      case null Runtime.trap("Tournament not found");
      case (?t) {
        t.roomId := ?roomId;
        t.roomPassword := ?roomPassword;
      };
    }
  };

  public func updateTournamentStatus(
    tournaments : Map.Map<TournamentId, Tournament>,
    id : TournamentId,
    status : Types.TournamentStatus,
  ) {
    switch (tournaments.get(id)) {
      case null Runtime.trap("Tournament not found");
      case (?t) {
        t.status := status;
      };
    }
  };
};
