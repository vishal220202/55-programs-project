//Find the sum of digits of a given number.
let num = 12345;
let sum = 0;

while (num > 0) {
  let digit = num % 10;
  sum = sum + digit;
  num = (num - digit) / 10;
}

console.log("Total Sum:", sum);
