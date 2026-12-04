//Find the maximum between three numbers using nested if-else.
let a = 45,
  b = 56,
  c = 70;
if (a >= b) {
  if (a >= c) {
    console.log("A is max");
  } else {
    console.log("C is max");
  }
} else {
  if (b >= c) {
    console.log("B is max");
  } else {
    console.log("C is max");
  }
}
