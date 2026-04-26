import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type NotifId = Common.NotifId;

  public type NotificationType = {
    #MatchReminder;
    #ResultUpdate;
    #WalletUpdate;
    #ReferralBonus;
    #Promo;
  };

  public type Notification = {
    id : NotifId;
    userId : UserId;
    notifType : NotificationType;
    message : Text;
    var isRead : Bool;
    createdAt : Timestamp;
  };

  public type NotificationPublic = {
    id : NotifId;
    userId : UserId;
    notifType : NotificationType;
    message : Text;
    isRead : Bool;
    createdAt : Timestamp;
  };
};
