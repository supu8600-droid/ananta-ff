import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Types "../types/notification";
import Common "../types/common";

module {
  public type UserId = Common.UserId;
  public type NotifId = Common.NotifId;
  public type Notification = Types.Notification;
  public type NotificationPublic = Types.NotificationPublic;
  public type NotificationType = Types.NotificationType;

  public func toPublic(n : Notification) : NotificationPublic {
    {
      id = n.id;
      userId = n.userId;
      notifType = n.notifType;
      message = n.message;
      isRead = n.isRead;
      createdAt = n.createdAt;
    }
  };

  public func sendNotification(
    notifications : Map.Map<UserId, List.List<Notification>>,
    userId : UserId,
    notifType : NotificationType,
    message : Text,
    nextId : Nat,
  ) {
    let notif : Notification = {
      id = nextId;
      userId = userId;
      notifType = notifType;
      message = message;
      var isRead = false;
      createdAt = Time.now();
    };
    switch (notifications.get(userId)) {
      case null {
        let list = List.empty<Notification>();
        list.add(notif);
        notifications.add(userId, list);
      };
      case (?list) list.add(notif);
    }
  };

  public func getNotifications(
    notifications : Map.Map<UserId, List.List<Notification>>,
    userId : UserId,
  ) : [NotificationPublic] {
    switch (notifications.get(userId)) {
      case null [];
      case (?list) list.map<Notification, NotificationPublic>(func(n) { toPublic(n) }).toArray();
    }
  };

  public func markRead(
    notifications : Map.Map<UserId, List.List<Notification>>,
    userId : UserId,
    notifId : NotifId,
  ) {
    switch (notifications.get(userId)) {
      case null {};
      case (?list) {
        list.mapInPlace(func(n : Notification) : Notification {
          if (n.id == notifId) {
            n.isRead := true;
            n
          } else n
        })
      };
    }
  };

  public func markAllRead(
    notifications : Map.Map<UserId, List.List<Notification>>,
    userId : UserId,
  ) {
    switch (notifications.get(userId)) {
      case null {};
      case (?list) {
        list.mapInPlace(func(n : Notification) : Notification {
          n.isRead := true;
          n
        })
      };
    }
  };
};
