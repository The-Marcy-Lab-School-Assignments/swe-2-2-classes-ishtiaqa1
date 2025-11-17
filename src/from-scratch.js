class Rectangle {
  constructor (length, width) {
    this.length = length;
    this.width = width;
  }
  getArea() {
    return this.length * this.width;
  }
  getPerimeter() {
    return (this.length * 2) + (this.width * 2);
  }
  isSquare() {
    return this.length === this.width;
  }
}

class Vehicle {
  constructor(type, capacity,color='black') {
    this.type = type;
    this.capacity = capacity;
    this.color = color;
    this.passengers = [];
  }
  paint(color) {
    this.color = color;
    return this.color;
  }
  addPassenger(passenger) {
    if (this.passengers.length >= this.capacity) {
      return -1;
    }
    this.passengers.push(passenger);
    return this.passengers.length;
  }
}

class PasswordManager {
  #password
  constructor(password) {
    this.#password = password;
  }
  checkPassword(attempt) {
    return attempt === this.#password ? true : false;
  }
  setPassword(oldPassword, newPassword) {
    if (this.checkPassword(oldPassword)) {
      this.#password = newPassword;
      return true;
    }
    return false;
  }
}

class TodoList {
  constructor(title) {
    this.title = title;
    this.list = [];
  }
  addItem(description) {
    this.list.push(description);
    return this.list.length;
  }
  removeItem(description) {
    const index = this.list.indexOf(description);
    if (index != -1) {
      return this.list.splice(index,1)[0];
    }
    return null;
  }
  getItems() {
    return [...this.list];
  }
}

class BankAccount {
  static holdings = [];
  #balance;

  constructor(firstName,lastName,balance=0){
    this.firstName = firstName;
    this.lastName = lastName;
    this.#balance = balance;
    BankAccount.holdings.push(this);
  }

  deposit(amount) {
    this.#balance += amount;
    return `Your balance is $${this.#balance.toFixed(2)}`
  }

  withdraw(amount) {
    if (amount < this.#balance) {
      this.#balance -= amount;
      return `Your balance is $${this.#balance.toFixed(2)}.`
    }
    return `You do not have enough funds.`
  }

  showBalance() {
    return `Your balance is $${this.#balance.toFixed(2)}`
  }

  static getTotalHoldings() {
    return BankAccount.holdings.reduce((acc,hold) => acc + hold.#balance, 0);
  }
}

module.exports = {
  Rectangle,
  Vehicle,
  PasswordManager,
  TodoList,
  BankAccount,
};
