import List "mo:core/List";
import Map "mo:core/Map";
import NotifLib "../lib/notification";
import Types "../types/notification";
import Common "../types/common";

mixin (
  notifications : Map.Map<Common.UserId, List.List<Types.Notification>>,
  nextNotifId : [var Nat],
) {
  public shared query ({ caller }) func getMyNotifications() : async [Types.NotificationPublic] {
    NotifLib.getNotifications(notifications, caller)
  };

  public shared ({ caller }) func markNotificationRead(notifId : Common.NotifId) : async () {
    NotifLib.markRead(notifications, caller, notifId)
  };

  public shared ({ caller }) func markAllNotificationsRead() : async () {
    NotifLib.markAllRead(notifications, caller)
  };
};
