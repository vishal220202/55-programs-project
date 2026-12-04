//Check whether a student qualifies for admission based on marks in three subjects.
let maths = 56,
  physics = 76,
  biology = 80;
let total = maths + physics + biology;
let avg = total / 3;
if (maths >= 40 && physics >= 40 && biology >= 40 && avg >= 60) {
  console.log("Qualified for admission");
} else {
  console.log("Not qualified for admission");
}
