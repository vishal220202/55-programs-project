//Create a menu-driven calculator that repeats until the user selects Exit.
let choice = 1;
let num1 = 10;
let num2 = 20;

do {
  switch (choice) {
    case 1:
      console.log("Addition:", num1 + num2);
      break;

    case 2:
      console.log("Subtraction:", num1 - num2);
      break;

    case 3:
      console.log("Multiplication:", num1 * num2);
      break;

    case 4:
      console.log("Division:", num1 / num2);
      break;

    case 5:
      console.log("Exit");
      break;

    default:
      console.log("Invalid Choice");
  }

  choice = 5;
} while (choice !== 5);
