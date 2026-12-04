//Check whether a person is eligible for a job based on age and qualification.
let age = 28,
  education = "bachelor";
if (
  age >= 18 &&
  age <= 60 &&
  (education === "bachelor" || education === "master")
) {
  console.log("eligible for job");
} else {
  console.log("not eligible for job");
}
