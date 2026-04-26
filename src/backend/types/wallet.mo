import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type TxId = Common.TxId;

  public type TransactionType = {
    #Deposit;
    #Withdraw;
    #EntryFee;
    #Winnings;
    #PerKillEarning;
  };

  public type TransactionStatus = {
    #Pending;
    #Completed;
    #Failed;
    #Approved;
    #Rejected;
  };

  public type Transaction = {
    id : TxId;
    txType : TransactionType;
    amount : Int; // paise
    status : TransactionStatus;
    createdAt : Timestamp;
    note : Text;
  };

  public type AddMoneyRequest = {
    id : TxId;
    userId : UserId;
    amount : Int; // paise
    upiId : Text;
    screenshotUrl : Text;
    var status : TransactionStatus;
    createdAt : Timestamp;
  };

  public type AddMoneyRequestPublic = {
    id : TxId;
    userId : UserId;
    amount : Int;
    upiId : Text;
    screenshotUrl : Text;
    status : TransactionStatus;
    createdAt : Timestamp;
  };

  public type WithdrawRequest = {
    id : TxId;
    userId : UserId;
    amount : Int; // paise
    upiId : Text;
    var status : TransactionStatus;
    createdAt : Timestamp;
  };

  public type WithdrawRequestPublic = {
    id : TxId;
    userId : UserId;
    amount : Int;
    upiId : Text;
    status : TransactionStatus;
    createdAt : Timestamp;
  };

  public type WalletInfo = {
    userId : UserId;
    balance : Int; // paise
    transactions : [Transaction];
  };

  public type AddMoneyInput = {
    amount : Int;
    upiId : Text;
    screenshotUrl : Text;
  };

  public type WithdrawInput = {
    amount : Int;
    upiId : Text;
  };

  public type AdminPaymentConfig = {
    upiId : Text;
    qrCodeUrl : Text;
    adminName : Text;
    instructions : Text;
  };
};
