class Hisob {
    constructor (balance = 0) {
        this.balance = balance
    }

    oshir(amount) {
        this.balance += amount;
    }

    yech(amount) {
        if (this.balance - amount < 0) {
            throw new  Error('Mablag yetarli emas')
        } else {
            this.balance -= amount
        }
    }

    getBalance() {
        return this.balance
    }
}

const a = new Hisob();

a.oshir(100000)

console.log(a.getBalance());

a.yech(1000);

console.log(a.getBalance());

