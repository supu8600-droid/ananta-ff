import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/support";
import Common "../types/common";

module {
  public type UserId = Common.UserId;
  public type TicketId = Common.TicketId;
  public type SupportTicket = Types.SupportTicket;
  public type SupportTicketPublic = Types.SupportTicketPublic;
  public type ChatMessage = Types.ChatMessage;
  public type TicketStatus = Types.TicketStatus;
  public type SenderRole = Types.SenderRole;
  public type CreateTicketInput = Types.CreateTicketInput;
  public type SendMessageInput = Types.SendMessageInput;

  public func toPublic(t : SupportTicket) : SupportTicketPublic {
    {
      id = t.id;
      userId = t.userId;
      subject = t.subject;
      description = t.description;
      status = t.status;
      createdAt = t.createdAt;
      updatedAt = t.updatedAt;
    }
  };

  public func createTicket(
    tickets : List.List<SupportTicket>,
    caller : UserId,
    input : CreateTicketInput,
    nextId : Nat,
  ) : SupportTicketPublic {
    let now = Time.now();
    let ticket : SupportTicket = {
      id = nextId;
      userId = caller;
      subject = input.subject;
      description = input.description;
      var status = #Open;
      createdAt = now;
      var updatedAt = now;
    };
    tickets.add(ticket);
    toPublic(ticket)
  };

  public func getMyTickets(
    tickets : List.List<SupportTicket>,
    caller : UserId,
  ) : [SupportTicketPublic] {
    tickets.filter(func(t : SupportTicket) : Bool {
      Principal.equal(t.userId, caller)
    }).map<SupportTicket, SupportTicketPublic>(func(t) { toPublic(t) }).toArray()
  };

  public func getAllTickets(
    tickets : List.List<SupportTicket>,
  ) : [SupportTicketPublic] {
    tickets.map<SupportTicket, SupportTicketPublic>(func(t) { toPublic(t) }).toArray()
  };

  public func updateTicketStatus(
    tickets : List.List<SupportTicket>,
    ticketId : TicketId,
    status : TicketStatus,
  ) {
    let found = tickets.find(func(t : SupportTicket) : Bool { t.id == ticketId });
    switch (found) {
      case null Runtime.trap("Ticket not found");
      case (?t) {
        t.status := status;
        t.updatedAt := Time.now();
      };
    }
  };

  public func sendMessage(
    chatMessages : Map.Map<TicketId, List.List<ChatMessage>>,
    caller : UserId,
    role : SenderRole,
    input : SendMessageInput,
  ) : ChatMessage {
    let msg : ChatMessage = {
      ticketId = input.ticketId;
      senderId = caller;
      senderRole = role;
      message = input.message;
      sentAt = Time.now();
    };
    switch (chatMessages.get(input.ticketId)) {
      case null {
        let list = List.empty<ChatMessage>();
        list.add(msg);
        chatMessages.add(input.ticketId, list);
      };
      case (?list) list.add(msg);
    };
    msg
  };

  public func getMessages(
    chatMessages : Map.Map<TicketId, List.List<ChatMessage>>,
    ticketId : TicketId,
  ) : [ChatMessage] {
    switch (chatMessages.get(ticketId)) {
      case null [];
      case (?list) list.toArray();
    }
  };
};
