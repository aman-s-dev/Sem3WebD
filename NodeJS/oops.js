class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    intro() {
        console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
    }
}
let p1 = new Person("Aman", 20);
p1.intro();

class Student {
    static college = 'ABES';
    static showClg(){
        console.log(Student.college);
    }
    constructor(name, roll, add, branch, mob){
        this.name = name;
        this.roll = roll;
        this.add = add;
        this.branch = branch;
        this.mob = mob;
    }

    intro() {
        console.log(this.roll, this.name, Student.college, this.branch, this.add, this.mob);
    }
}
let s1 = new Student('Aman', 153025, 'Indirapuram', 'CSE-AIML', 7827985302);
s1.intro();
Student.showClg();

class BankAccount{
    #accNum;
    accHolder;
    balance;
    constructor(acc, holder, bal){
        this.accNum = acc;
        this.accHolder = holder;
        this.balance = bal;
    }

    deposit(amount) {
        this.balance += amount;
        console.log(this.balance);
    }
    withdraw(amount) {
        if (amount > this.balance){
            console.log('Insufficient Balance')
            return
        }
        this.balance -= amount;
        console.log(this.balance);
    }
}

let ac1 = new BankAccount(201, 'Aman', 20000);
ac1.withdraw(100000);