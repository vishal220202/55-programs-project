//Create a grade calculator (A, B, C, D, Fail) based on marks.
let maths = 89,
  science = 87,
  biology = 90;

let total = maths + science + biology;
let avg = total / 3;

console.log("Maths: ", maths, "Science: ", science, "Biology: ", biology);
console.log("Total: ", total);
console.log("Avrage: ", avg.toFixed(2));

if (maths >= 35 && science >= 35 && biology >= 35) {
  console.log("Pass");

  if (avg >= 80) {
    console.log("A grade");
  } else if (avg >= 60) {
    console.log("B grade");
  } else if (avg >= 50) {
    console.log("C grade");
  } else if (avg >= 35) {
    console.log("D grade");
  } else {
    console.log("Pass Class");
  }
} else {
  console.log("Fail");
}
