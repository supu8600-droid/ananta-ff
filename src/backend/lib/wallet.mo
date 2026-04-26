import List "mo:core/List";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Types "../types/wallet";
import Common "../types/common";

module {
  public type UserId = Common.UserId;
  public type TxId = Common.TxId;
  public type Transaction = Types.Transaction;
  public type AddMoneyRequest = Types.AddMoneyRequest;
  public type AddMoneyRequestPublic = Types.AddMoneyRequestPublic;
  public type WithdrawRequest = Types.WithdrawRequest;
  public type WithdrawRequestPublic = Types.WithdrawRequestPublic;
  public type WalletInfo = Types.WalletInfo;
  public type AddMoneyInput = Types.AddMoneyInput;
  public type WithdrawInput = Types.WithdrawInput;
  public type TransactionStatus = Types.TransactionStatus;
  public type TransactionType = Types.TransactionType;

  public func getBalance(
    balances : Map.Map<UserId, Int>,
    userId : UserId,
  ) : Int {
    switch (balances.get(userId)) {
      case null 0;
      case (?b) b;
    }
  };

  public func getWallet(
    balances : Map.Map<UserId, Int>,
    txHistory : Map.Map<UserId, List.List<Transaction>>,
    userId : UserId,
  ) : WalletInfo {
    let balance = getBalance(balances, userId);
    let txs = switch (txHistory.get(userId)) {
      case null [];
      case (?list) list.toArray();
    };
    { userId; balance; transactions = txs }
  };

  public func requestAddMoney(
    addMoneyRequests : List.List<AddMoneyRequest>,
    caller : UserId,
    input : AddMoneyInput,
    nextId : Nat,
  ) : AddMoneyRequestPublic {
    if (input.amount <= 0) {
      Runtime.trap("Amount must be positive")
    };
    let req : AddMoneyRequest = {
      id = nextId;
      userId = caller;
      amount = input.amount;
      upiId = input.upiId;
      screenshotUrl = input.screenshotUrl;
      var status = #Pending;
      createdAt = Time.now();
    };
    addMoneyRequests.add(req);
    toPublicAddMoney(req)
  };

  public func approveAddMoney(
    addMoneyRequests : List.List<AddMoneyRequest>,
    balances : Map.Map<UserId, Int>,
    txHistory : Map.Map<UserId, List.List<Transaction>>,
    requestId : TxId,
    nextTxId : Nat,
  ) {
    let req = switch (addMoneyRequests.find(func(r : AddMoneyRequest) : Bool { r.id == requestId })) {
      case null Runtime.trap("Add money request not found");
      case (?r) r;
    };
    if (req.status != #Pending) {
      Runtime.trap("Request is not pending")
    };
    req.status := #Approved;
    credit(balances, txHistory, req.userId, req.amount, #Deposit, "Add money approved", nextTxId)
  };

  public func rejectAddMoney(
    addMoneyRequests : List.List<AddMoneyRequest>,
    requestId : TxId,
  ) {
    let req = switch (addMoneyRequests.find(func(r : AddMoneyRequest) : Bool { r.id == requestId })) {
      case null Runtime.trap("Add money request not found");
      case (?r) r;
    };
    if (req.status != #Pending) {
      Runtime.trap("Request is not pending")
    };
    req.status := #Rejected
  };

  public func requestWithdraw(
    withdrawRequests : List.List<WithdrawRequest>,
    balances : Map.Map<UserId, Int>,
    txHistory : Map.Map<UserId, List.List<Transaction>>,
    caller : UserId,
    input : WithdrawInput,
    nextId : Nat,
    nextTxId : Nat,
  ) : WithdrawRequestPublic {
    if (input.amount <= 0) {
      Runtime.trap("Amount must be positive")
    };
    let balance = getBalance(balances, caller);
    if (balance < input.amount) {
      Runtime.trap("Insufficient balance")
    };
    // Debit immediately, set pending
    debit(balances, txHistory, caller, input.amount, #Withdraw, "Withdrawal requested", nextTxId);
    let req : WithdrawRequest = {
      id = nextId;
      userId = caller;
      amount = input.amount;
      upiId = input.upiId;
      var status = #Pending;
      createdAt = Time.now();
    };
    withdrawRequests.add(req);
    toPublicWithdraw(req)
  };

  public func approveWithdraw(
    withdrawRequests : List.List<WithdrawRequest>,
    requestId : TxId,
  ) {
    let req = switch (withdrawRequests.find(func(r : WithdrawRequest) : Bool { r.id == requestId })) {
      case null Runtime.trap("Withdraw request not found");
      case (?r) r;
    };
    if (req.status != #Pending) {
      Runtime.trap("Request is not pending")
    };
    req.status := #Approved
  };

  public func rejectWithdraw(
    withdrawRequests : List.List<WithdrawRequest>,
    balances : Map.Map<UserId, Int>,
    txHistory : Map.Map<UserId, List.List<Transaction>>,
    requestId : TxId,
    nextTxId : Nat,
  ) {
    let req = switch (withdrawRequests.find(func(r : WithdrawRequest) : Bool { r.id == requestId })) {
      case null Runtime.trap("Withdraw request not found");
      case (?r) r;
    };
    if (req.status != #Pending) {
      Runtime.trap("Request is not pending")
    };
    req.status := #Rejected;
    // Refund balance
    credit(balances, txHistory, req.userId, req.amount, #Deposit, "Withdrawal rejected - refund", nextTxId)
  };

  public func debit(
    balances : Map.Map<UserId, Int>,
    txHistory : Map.Map<UserId, List.List<Transaction>>,
    userId : UserId,
    amount : Int,
    txType : TransactionType,
    note : Text,
    txId : Nat,
  ) {
    let current = getBalance(balances, userId);
    if (current < amount) {
      Runtime.trap("Insufficient balance")
    };
    balances.add(userId, current - amount);
    recordTx(txHistory, userId, txId, txType, -amount, #Completed, note)
  };

  public func credit(
    balances : Map.Map<UserId, Int>,
    txHistory : Map.Map<UserId, List.List<Transaction>>,
    userId : UserId,
    amount : Int,
    txType : TransactionType,
    note : Text,
    txId : Nat,
  ) {
    let current = getBalance(balances, userId);
    balances.add(userId, current + amount);
    recordTx(txHistory, userId, txId, txType, amount, #Completed, note)
  };

  func recordTx(
    txHistory : Map.Map<UserId, List.List<Transaction>>,
    userId : UserId,
    txId : Nat,
    txType : TransactionType,
    amount : Int,
    status : TransactionStatus,
    note : Text,
  ) {
    let tx : Transaction = {
      id = txId;
      txType = txType;
      amount = amount;
      status = status;
      createdAt = Time.now();
      note = note;
    };
    switch (txHistory.get(userId)) {
      case null {
        let list = List.empty<Transaction>();
        list.add(tx);
        txHistory.add(userId, list);
      };
      case (?list) list.add(tx);
    }
  };

  public func toPublicAddMoney(r : AddMoneyRequest) : AddMoneyRequestPublic {
    {
      id = r.id;
      userId = r.userId;
      amount = r.amount;
      upiId = r.upiId;
      screenshotUrl = r.screenshotUrl;
      status = r.status;
      createdAt = r.createdAt;
    }
  };

  public func toPublicWithdraw(r : WithdrawRequest) : WithdrawRequestPublic {
    {
      id = r.id;
      userId = r.userId;
      amount = r.amount;
      upiId = r.upiId;
      status = r.status;
      createdAt = r.createdAt;
    }
  };
};
