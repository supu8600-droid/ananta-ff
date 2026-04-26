import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type TicketId = Common.TicketId;

  public type TicketStatus = { #Open; #InProgress; #Resolved };
  public type SenderRole = { #User; #Admin };

  public type SupportTicket = {
    id : TicketId;
    userId : UserId;
    subject : Text;
    description : Text;
    var status : TicketStatus;
    createdAt : Timestamp;
    var updatedAt : Timestamp;
  };

  public type SupportTicketPublic = {
    id : TicketId;
    userId : UserId;
    subject : Text;
    description : Text;
    status : TicketStatus;
    createdAt : Timestamp;
    updatedAt : Timestamp;
  };

  public type ChatMessage = {
    ticketId : TicketId;
    senderId : UserId;
    senderRole : SenderRole;
    message : Text;
    sentAt : Timestamp;
  };

  public type CreateTicketInput = {
    subject : Text;
    description : Text;
  };

  public type SendMessageInput = {
    ticketId : TicketId;
    message : Text;
  };
};
