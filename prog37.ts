//Create a number guessing game.
let num = 7;
let userNum = 5;

do {
  if (userNum === num) {
    console.log("Right Number");
  } else {
    console.log("Wrong Number");
  }

  userNum = 7;
} while (userNum !== num);

console.log("wrong choice");
