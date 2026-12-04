//Find the minimum between three numbers.
let a = 45,
  b = 56,
  c = 70;
if (a <= b) {
  if (a <= c) {
    console.log("A is minimum");
  } else {
    console.log("C is minimum");
  }
} else {
  if (b <= c) {
    console.log("B is minimum");
  } else {
    console.log("C is minimum");
  }
}
