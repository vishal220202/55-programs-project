//Check whether a number is in the range of 1–100, 101–200, or above 200.
let num = 123;
if (num >= 1 && num <= 100) {
  console.log(`${num} is range to 1-100`);
} else if (num >= 101 && num <= 200) {
  console.log(`${num} is range to 101-200`);
} else if (num > 200) {
  console.log(`${num} is above 200`);
} else {
  console.log(`${num} is below 1`);
}
