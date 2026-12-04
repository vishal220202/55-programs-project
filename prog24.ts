//Create an interest bill calculator using switch.
let amount = 10000;
let choice = 2;
let interest;
switch (choice) {
  case 1:
    interest = (amount * 5) / 100;
    console.log("Interest Rate: 5%");
    console.log("Interest Amount:", interest);
    break;

  case 2:
    interest = (amount * 10) / 100;
    console.log("Interest Rate: 10%");
    console.log("Interest Amount:", interest);
    break;

  case 3:
    interest = (amount * 15) / 100;
    console.log("Interest Rate: 15%");
    console.log("Interest Amount:", interest);
    break;

  default:
    console.log("Invalid Choice");
}
