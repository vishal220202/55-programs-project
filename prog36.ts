//Create a password verification program that allows repeated attempts.
let correctPassword = "12345";
let enteredPassword = "";
let count = 0;

do {
  enteredPassword = "12345";
  count++;

  if (enteredPassword === correctPassword) {
    console.log("Login Successful");
  } else {
    console.log("Wrong Password");
  }
} while (enteredPassword !== correctPassword);

console.log("Total Count:", count);
