import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import TournamentLib "../lib/tournament";
import WalletLib "../lib/wallet";
import UserLib "../lib/user";
import NotifLib "../lib/notification";
import Types "../types/tournament";
import WalletTypes "../types/wallet";
import UserTypes "../types/user";
import NotifTypes "../types/notification";
import Common "../types/common";

mixin (
  tournaments : Map.Map<Common.TournamentId, Types.Tournament>,
  tournamentJoins : List.List<Types.JoinedTournament>,
  matchResults : List.List<Types.MatchResult>,
  nextTournamentId : [var Nat],
  walletBalances : Map.Map<Common.UserId, Int>,
  txHistory : Map.Map<Common.UserId, List.List<WalletTypes.Transaction>>,
  nextTxId : [var Nat],
  users : Map.Map<Common.UserId, UserTypes.UserInternal>,
  notifications : Map.Map<Common.UserId, List.List<NotifTypes.Notification>>,
  nextNotifId : [var Nat],
) {
  public shared ({ caller }) func createTournament(input : Types.CreateTournamentInput) : async Types.TournamentInfo {
    let info = TournamentLib.createTournament(tournaments, input, nextTournamentId[0]);
    nextTournamentId[0] += 1;
    info
  };

  public shared query func listTournaments() : async [Types.TournamentInfo] {
    TournamentLib.listTournaments(tournaments)
  };

  public shared query func getTournament(id : Common.TournamentId) : async ?Types.TournamentInfo {
    TournamentLib.getTournament(tournaments, id)
  };

  public shared ({ caller }) func joinTournament(input : Types.JoinTournamentInput) : async Types.JoinedTournament {
    // Validate and deduct entry fee
    let t = switch (TournamentLib.getTournament(tournaments, input.tournamentId)) {
      case null Runtime.trap("Tournament not found");
      case (?t) t;
    };
    if (t.entryFee > 0) {
      WalletLib.debit(
        walletBalances,
        txHistory,
        caller,
        t.entryFee,
        #EntryFee,
        "Entry fee: " # t.title,
        nextTxId[0],
      );
      nextTxId[0] += 1;
    };
    let join = TournamentLib.joinTournament(tournaments, tournamentJoins, caller, input);
    // Send notification
    NotifLib.sendNotification(
      notifications,
      caller,
      #MatchReminder,
      "Successfully joined tournament: " # t.title,
      nextNotifId[0],
    );
    nextNotifId[0] += 1;
    join
  };

  public shared ({ caller }) func submitMatchResult(input : Types.SubmitResultInput) : async Types.MatchResultPublic {
    let result = TournamentLib.submitResult(tournaments, matchResults, caller, input);
    // Credit winnings
    if (result.winnings > 0) {
      WalletLib.credit(
        walletBalances,
        txHistory,
        caller,
        result.winnings,
        #Winnings,
        "Match winnings",
        nextTxId[0],
      );
      nextTxId[0] += 1;
      // Credit per kill separately for transparency
      let t = switch (TournamentLib.getTournament(tournaments, input.tournamentId)) {
        case null Runtime.trap("Tournament not found");
        case (?t) t;
      };
      let killEarnings = t.perKillReward * input.kills.toInt();
      if (killEarnings > 0) {
        // Per kill already included in winnings; notify
        NotifLib.sendNotification(
          notifications,
          caller,
          #ResultUpdate,
          "Match result recorded. Kills: " # debug_show(input.kills) # " | Winnings: ₹" # debug_show(result.winnings / 100),
          nextNotifId[0],
        );
        nextNotifId[0] += 1;
      };
      // Wallet credit notification
      NotifLib.sendNotification(
        notifications,
        caller,
        #WalletUpdate,
        "Wallet credited: ₹" # debug_show(result.winnings / 100),
        nextNotifId[0],
      );
      nextNotifId[0] += 1;
    };
    // Update user stats
    UserLib.addXp(users, caller, input.kills * 10 + 50);
    UserLib.updateStats(users, caller, input.kills, result.winnings, input.placement == 1);
    result
  };

  public shared query ({ caller }) func getMyJoinedTournaments() : async [Types.JoinedTournament] {
    TournamentLib.getMyJoinedTournaments(tournamentJoins, caller)
  };

  public shared ({ caller }) func setRoomDetails(
    id : Common.TournamentId,
    roomId : Text,
    roomPassword : Text,
  ) : async () {
    TournamentLib.setRoomDetails(tournaments, id, roomId, roomPassword)
  };

  public shared ({ caller }) func updateTournamentStatus(
    id : Common.TournamentId,
    status : Types.TournamentStatus,
  ) : async () {
    TournamentLib.updateTournamentStatus(tournaments, id, status)
  };
};
