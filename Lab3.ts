class BankAccount {
    protected owner: string;
    protected balance: number;

    constructor(owner: string, balance: number) {
        this.owner = owner;
        this.balance = balance;
    }

    deposit(amount: number): void {
        this.balance += amount;
    }

    getInfo(): void {
        console.log(`เจ้าของ: ${this.owner} | ยอด: ${this.balance}`);
    }
}

class SavingAccount extends BankAccount {
    private interestRate: number;

    constructor(owner: string, balance: number, rate: number) {
        super(owner, balance);
        this.interestRate = rate;
    }

    override getInfo(): void {
        super.getInfo();
        console.log(`อัตราดอกเบี้ย: ${this.interestRate}%`);
    }
}

class CurrentAccount extends BankAccount {
    private overdraftLimit: number;

    constructor(owner: string, balance: number, limit: number) {
        super(owner, balance);
        this.overdraftLimit = limit;
    }

    withdraw(amount: number): void {
        if (amount <= this.balance + this.overdraftLimit) {
            this.balance -= amount;
        } else {
            console.log("ยอดเงินไม่พอสำหรับการถอน");
        }
    }
}

class LoanAccount extends BankAccount {
    private loanAmount: number;

    constructor(owner: string, loanAmount: number) {
        super(owner, 0);
        this.loanAmount = loanAmount;
    }

    makePayment(amount: number): void {
        this.loanAmount -= amount;
    }

    override getInfo(): void {
        console.log(`เจ้าของ: ${this.owner} | ยอดหนี้คงเหลือ: ${this.loanAmount}`);
    }
}

const accounts: BankAccount[] = [
    new SavingAccount("สมชาย", 10000, 3.5),
    new CurrentAccount("สมหญิง", 5000, 2000),
    new LoanAccount("สมศรี", 50000)
];

for (let acc of accounts) {
    console.log(`--- ${acc.constructor.name} ---`);
    acc.getInfo();
}