// JS LAB 3 — Part 1: Destructuring ({} & [])  |  Part 2 (Dec 27): Spread & Rest
// Run in terminal: node js-lab-3.js

const employee = {
  id: 42,
  name: "Kaustav",
  role: "Frontend Dev",
  city: "Noida",
};

const scores = [78, 92, 85, 64];

const product = {
  title: "WCAG Audit Handbook",
  price: 499,
};

// ===============================================================
// PART 1 — DESTRUCTURING (TODAY: Dec 26 | NO AI autocomplete!)
// ===============================================================

// 1. (Basic Object Destructuring):
//    Pull `name` and `city` out of `employee` in ONE line.
//    Print both with console.log().

const { name, city } = employee;
console.log(name, city);

// 2. (Rename + Default Value):
//    From `employee`:
//    - Pull `role` and RENAME it to `jobTitle`
//    - Pull `department` with a DEFAULT value of `"Accessibility"` (since employee has no department!)
//    Print `jobTitle` and `department`.

const { role: jobTitle, department = "Accessibility" } = employee;
console.log(jobTitle, department);

// 3. (Array Destructuring + Skipping):
//    From `scores` ([78, 92, 85, 64]):
//    - Pull the 1st score into `firstScore`
//    - Skip the 2nd score, and pull the 3rd score into `thirdScore`
//    Print `firstScore` and `thirdScore` (should print 78 and 85).

const [firstScore, , thirdScore] = scores;
console.log(firstScore, thirdScore);

// 4. (Function Parameter Destructuring — just like React Props!):
//    Write a function `showProduct({ title, price })` that prints:
//    "WCAG Audit Handbook costs ₹499"
//    Call it with `showProduct(product)`.

function showProduct({ title, price }) {
  console.log(title + " costs " + price);
}
showProduct(product);

// 5. (Bonus — Mini React useState Simulation!):
//    This function returns a 2-item array just like React's useState():
function fakeUseState(initialValue) {
  let value = initialValue;
  function setValue(newVal) {
    value = newVal;
    console.log("State updated to:", value);
  }
  return [value, setValue];
}
//    Use ARRAY destructuring to pull `[count, setCount]` out of `fakeUseState(0)`.
//    Print `count`, then call `setCount(1)`.

const [count, setCount] = fakeUseState(0);
console.log(count);
setCount(1);
console.log(count);

// ===============================================================
// PART 2 — SPREAD (...) & REST (Pure JS — NO AI autocomplete!)
// ===============================================================

const baseSkills = ["HTML5", "CSS3"];
const extraSkills = ["JavaScript", "ARIA"];

const profile = {
  id: 7,
  name: "Kaustav",
  role: "Trainee",
  city: "Delhi",
};

const ranks = ["Gold", "Silver", "Bronze", "Participant"];

// 6. (Spread — Copy + Add without touching original!):
//    Create `allSkills` combining `baseSkills`, `extraSkills`, AND `"JSON"` at the end using `...`.
//    Print `allSkills` AND print `baseSkills` (verify `baseSkills` still only has 2 items!).

const allSkills = [...baseSkills, ...extraSkills, "JSON"];
console.log(baseSkills);
console.log(allSkills);

// 7. (Spread — Copy + Override Object property!):
//    Create `updatedProfile` by copying `profile` with `...` and overriding:
//      - `role` -> "Web Developer"
//      - `city` -> "Noida"
//    Print `updatedProfile` AND verify `profile.city` is STILL "Delhi"!

const updatedProfile = { ...profile, role: "Web Developer", city: "Noida" };
console.log(updatedProfile);
console.log(profile.city);
console.log(updatedProfile.city);

// 8. (Rest — Array Destructuring):
//    From `ranks`, put "Gold" into `winner` and gather all remaining items into `others` using `...`.
//    Print `winner` and `others`.
const [winner, ...others] = ranks;
console.log(winner);
console.log(others);
// 9. (Rest — Object Destructuring):
//    From `profile`, pull `id` out separately and gather the remaining keys into `publicProfile` using `...`.
//    Print `id` and `publicProfile`. (Handy trick for hiding private fields like id/password!)

const { id, ...publicProfile } = profile;
console.log(id);
console.log(publicProfile);

// 10. (Rest — Function Parameter):
//     Write `function logTools(primary, ...extras)` that prints:
//       - "Main tool:" followed by `primary`
//       - "Other tools:" followed by `extras` (as an array)
//     Call it with: logTools("VS Code", "Chrome DevTools", "NVDA", "Git");

function logTools(primary, ...extras) {
  console.log("Main tool:", primary);
  console.log("Other tools:", extras);
}
logTools("VS Code", "Chrome DevTools", "NVDA", "Git");
