class BankAccount {
    #balance;
    constructor(initialBalance){
        this.#balance = initialBalance;// truly private property
        this.name ="";
    }
    getBalance(){
        return this.#balance;
    }

    deposit(amount){
        if(amount > 0){
            this.#balance += amount;
            console.log(`Deposited $${amount}`);
        }else {
            console.log("Deposit must be positive");
        }
    }
}

const myAccount = new BankAccount(1000);

console.log(myAccount.getBalance());
myAccount.deposit(500);
console.log(myAccount.getBalance());