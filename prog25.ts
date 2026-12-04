//Create a simple ATM menu (Balance Check, Deposit, Withdraw, Exit).
let balance = 5000;
let choice = 1;
let amount = 1000;
switch (choice) {
  case 1:
    console.log("Your Balance:", balance);
    break;

  case 2:
    balance = balance + amount;
    console.log("Deposit Successful");
    console.log("Updated Balance:", balance);
    break;

  case 3:
    balance = balance - amount;
    console.log("Withdraw Successful");
    console.log("Remaining Balance:", balance);
    break;

  default:
    console.log("Invalid Choice");
}
