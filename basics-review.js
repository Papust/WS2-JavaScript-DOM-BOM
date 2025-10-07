// basics-review.js
// Run with: node basics-review.js  (or paste line-by-line in the browser console)

// ---- Step 1: Variables & Data Types ----
let myVariable;                       // undefined
console.log("undefined ->", myVariable);

myVariable = 2;                       // number
console.log("number ->", myVariable, typeof myVariable);

myVariable = "2";                     // string
console.log("string ->", myVariable, typeof myVariable);

// Number + String = String (left to right)
let r1 = "A string" + 2 + 3;          // "A string23"
let r2 = 2 + 3 + "A string";          // "5A string"
console.log(r1, r2);

// ---- Step 2: Scope (where things are visible) ----
// Avoid globals. If you must demonstrate one:
globalThis.demoGlobal = "Visible everywhere (avoid in real apps)";
console.log(globalThis.demoGlobal);

// function scope with var
function scopeWithVar() {
    if (true) {
        var tmp = 123;
    }
    console.log("var inside function ->", tmp); // 123
}
scopeWithVar();

// block scope with let/const
function scopeWithLet() {
    if (true) {
        let tmp = 123;
        console.log("let inside block ->", tmp); // 123
    }
    // console.log(tmp); // would error: ReferenceError
}
scopeWithLet();

// const cannot be reassigned
const bar = 123;
// bar = 456; // uncomment to see the error

// ---- Step 3: Functions (reusable code) ----
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("world"));

// ---- Step 4: Arrays (lists) ----
const myArray = ["item1", "item2", "item3"];
console.log("first item ->", myArray[0]);