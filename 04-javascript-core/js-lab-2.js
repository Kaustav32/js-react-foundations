// JS LAB 2 — Fundamentals & Async (Scope, Closures, Arrow `this`, JSON, async/await)
// Run in terminal: node js-lab-2.js

// PRE-BUILT MOCK FETCH HELPER (Simulates server API calls without needing internet!)
function fakeFetch(shouldSucceed) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      if (shouldSucceed) {
        resolve({
          ok: true,
          status: 200,
          json: async function () {
            return { id: 1, title: "HTML5 & EPUB Spec", status: "Ready" };
          },
        });
      } else {
        resolve({
          ok: false,
          status: 404,
          json: async function () {
            return { error: "Not found" };
          },
        });
      }
    }, 300);
  });
}

// ===============================================================
// WRITE YOUR SOLUTIONS BELOW (NO AI autocomplete!):
// ===============================================================

// 1. (Scope & const):
//    a) Fix this block so `console.log(role)` at the bottom prints "HTML Dev" without ReferenceError:
if (true) {
  var role = "HTML Dev";
}
console.log(role); // <-- uncomment & fix where `let role` is declared!

//    b) Add "CSS3" into `const skills = ["HTML5"];` using `.push()` (does NOT throw TypeError!)
//       and print `skills`.
const skills = ["HTML5"];
skills.push("CSS3");
console.log(skills);

// 2. (Closure): Write `createPointsTracker(start)` that keeps `total = start` private,
//    and returns an inner function taking `(pts)` that adds `pts` to `total` and returns the new `total`.
//    Test it:
//      const add = createPointsTracker(10);
//      console.log(add(5));  // should print 15
//      console.log(add(10)); // should print 25

function createPointsTracker(start) {
  let total = start;
  return function (pts) {
    total = total + pts;
    return total;
  };
}

const add = createPointsTracker(10);
console.log(add(5)); // should print 15
console.log(add(10)); // should print 25

// 3. (Arrow `{ }` Return + Object Method `this` Traps): Fix BOTH broken lines below!
//    a) Broken arrow with `{ }`:
const square = (n) => {
  return n * n;
};
console.log("Square of 5:", square(5)); // currently prints undefined! Fix it!

//    b) Broken object arrow method (`this` becomes undefined in arrow!):
const employee = {
  name: "Kaustav",
  greet: function () {
    return "Hi, I am " + this.name;
  },
};
console.log(employee.greet()); // currently prints "Hi, I am undefined"! Fix `greet`!

// 4. (Safe JSON.parse with try/catch): Write `parseSafely(jsonText)`:
//    - Inside `try { ... }`: return `JSON.parse(jsonText)`
//    - Inside `catch (err) { ... }`: print "Invalid JSON!" and return `null`
//    Test BOTH:
//      console.log(parseSafely('{"company":"DocuSpec","sector":60}'));
//      console.log(parseSafely("{ company: 'DocuSpec', sector: 60, }"));
function parseSafely(jsonText) {
  try {
    return JSON.parse(jsonText);
  } catch (err) {
    console.log("Invalid JSON!");
    return null;
  }
}

console.log(parseSafely('{"company":"DocuSpec","sector":60}'));
console.log(parseSafely("{ company: 'DocuSpec', sector: 60, }"));

// 5. (async / await + res.ok + try/catch): Write `async function loadSpec(shouldSucceed)`:
//    - Inside `try`:
//        1) `const res = await fakeFetch(shouldSucceed);`
//        2) Check `if (!res.ok) { throw new Error("HTTP Error " + res.status); }`
//        3) `const data = await res.json();`
//        4) Print `"Loaded:"` and `data.title`
//    - Inside `catch (err)`:
//        Print `"Handled error:"` and `err.message`
//    Call BOTH:
//      loadSpec(true);
//      loadSpec(false);

async function loadSpec(shouldSucceed) {
  try {
    const res = await fakeFetch(shouldSucceed);
    if (!res.ok) {
      throw new Error("HTTP Error" + res.status);
    }
    const data = await res.json();
    console.log("Loaded: " + data.title);
  } catch (err) {
    console.log("Handled error: " + err.message);
  }
}
loadSpec(true);
loadSpec(false);
