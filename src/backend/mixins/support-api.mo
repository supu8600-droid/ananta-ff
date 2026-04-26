import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import SupportLib "../lib/support";
import Types "../types/support";
import Common "../types/common";

mixin (
  supportTickets : List.List<Types.SupportTicket>,
  chatMessages : Map.Map<Common.TicketId, List.List<Types.ChatMessage>>,
  nextTicketId : [var Nat],
) {
  public shared ({ caller }) func createSupportTicket(input : Types.CreateTicketInput) : async Types.SupportTicketPublic {
    let ticket = SupportLib.createTicket(supportTickets, caller, input, nextTicketId[0]);
    nextTicketId[0] += 1;
    ticket
  };

  public shared query ({ caller }) func getMyTickets() : async [Types.SupportTicketPublic] {
    SupportLib.getMyTickets(supportTickets, caller)
  };

  public shared query ({ caller }) func getAllTickets() : async [Types.SupportTicketPublic] {
    SupportLib.getAllTickets(supportTickets)
  };

  public shared ({ caller }) func updateTicketStatus(ticketId : Common.TicketId, status : Types.TicketStatus) : async () {
    SupportLib.updateTicketStatus(supportTickets, ticketId, status)
  };

  public shared ({ caller }) func sendSupportMessage(input : Types.SendMessageInput) : async Types.ChatMessage {
    // Determine role: check if caller owns the ticket
    let ticket = supportTickets.find(func(t : Types.SupportTicket) : Bool {
      t.id == input.ticketId
    });
    let role : Types.SenderRole = switch (ticket) {
      case null Runtime.trap("Ticket not found");
      case (?t) {
        if (Principal.equal(t.userId, caller)) #User else #Admin
      };
    };
    SupportLib.sendMessage(chatMessages, caller, role, input)
  };

  public shared query func getSupportMessages(ticketId : Common.TicketId) : async [Types.ChatMessage] {
    SupportLib.getMessages(chatMessages, ticketId)
  };
};
