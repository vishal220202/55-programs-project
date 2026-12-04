//Create a shopping discount calculator based on purchase amount.
let amount = 2500,
  dispercent = 0;
if (amount >= 5000) {
  dispercent = 20;
} else if (amount >= 2000) {
  dispercent = 10;
} else if (amount >= 1000) {
  dispercent = 5;
} else {
  dispercent = 0;
}
let disamount = (amount * dispercent) / 100;
let finalamount = amount - disamount;
console.log("purches amount: ", amount);
console.log("discount: ", disamount);
console.log("final amount: ", finalamount);
