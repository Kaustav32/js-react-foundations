// JS LAB 1 — Practical Array Methods (.filter, .map, .find, .some)
// Run in terminal: node js-lab-1.js

const tasks = [
  { id: 101, title: "HTML5 Audit", format: "HTML5", pages: 45, done: true },
  { id: 102, title: "EPUB Chapter 1", format: "EPUB", pages: 80, done: false },
  { id: 103, title: "XML Tag Fix", format: "XML", pages: 120, done: true },
  { id: 104, title: "EPUB Chapter 3", format: "EPUB", pages: 180, done: false },
  {
    id: 105,
    title: "ARIA Table Check",
    format: "HTML5",
    pages: 30,
    done: false,
  },
];

// ===============================================================
// WRITE YOUR SOLUTIONS BELOW (NO AI autocomplete!):
// ===============================================================

// 1. (.filter): Get an array `pendingTasks` of ONLY tasks where `done === false`.
//    Print `pendingTasks` with console.log().
const pendingTasks = tasks.filter(function (s) {
  return s.done === false;
});
console.log(pendingTasks);

// 2. (.map): Create an array `titles` containing ONLY the title strings of all 5 tasks.
//    Print `titles`.
const titles = tasks.map(function (s) {
  return s.title;
});
console.log(titles);

// 3. (.find): Find the single task object whose `id === 103`, save it in `foundTask`.
//    Safely print `foundTask.title` ONLY if `foundTask` exists (or "Not found").
//    (Also test searching for `id === 999` to verify your safety check doesn't crash!)
const foundTask = tasks.find(function (s) {
  return s.id === 103;
});
console.log(foundTask);
console.log(foundTask.title);
const safeCheck = tasks.find(function (s) {
  return s.id === 999;
});
console.log(safeCheck);

// 4. (.filter + .map chained): Get an array `bigEpubLabels` ONLY for tasks where
//    `format === "EPUB"` AND `pages >= 100`, formatted as:
//    "EPUB Chapter 3 (180 pages)"
//    Print `bigEpubLabels`.
const bigEpubLables = tasks
  .filter(function (s) {
    return s.format === "EPUB" && s.pages >= 100;
  })
  .map(function (s) {
    return `${s.title} - ${s.format} - (${s.pages} pages)`;
    // return s.title + " - " + s.format + " (" + s.pages + " pages)";
  });
console.log(bigEpubLables);

// 5a. (.some): Check if ANY task has `done === false` and store true/false in `hasPending`.
//     Print `hasPending`.
const hasPending = tasks.some(function (s) {
  return s.done === false;
});
console.log(hasPending);
// 5b. (.map -> HTML strings, just like React rendering!):
//     Create `htmlItems` turning EVERY task into:
//     "<li>HTML5 Audit — HTML5</li>"
//     Print `htmlItems`.
const htmlItems = tasks.map(function (s) {
  return `<li>${s.title} - ${s.format}</li>`;
});
console.log(htmlItems);
