//! any
//! unknow
//! void
//! never


//! any
// “Disable type checking for this variable”
// ✔ You can assign anything
// ✔ No errors at all
// 😈 Why any is dangerous

/*

let value: any = "hello";

value.toUpperCase(); // ✅ works
value.toFixed(2);    // ❌ runtime error (but TS allows it)

👉 TypeScript does not warn you

So you lose the main benefit of TypeScript (type safety)
*/



//! unknow

// unknown is a type-safe alternative to any.
// It represents a value whose type is not known at the time of writing, but unlike any, you cannot use it directly without performing type checking.

// 🔹 Key Point

// With unknown, TypeScript forces you to narrow the type before using it

/*
Example
let value: unknown = "hello";

value.toUpperCase(); // ❌ Error

✔ You cannot use it directly

🔹 After Type Narrowing
if (typeof value === "string") {
    value.toUpperCase(); // ✅ Allowed
}

✔ Now it's safe


🔹 When to use
When you don’t know the type in advance
API responses
Dynamic data (like JSON)

*/

//! void

// void is a type used to represent the absence of a return value.
// It is mainly used as a return type for functions that do not return anything meaningful.

/*
🔹 Example
function greet(): void {
    console.log("Hello");
}

✔ This function performs an action but does not return a value

!🔹 Important Point
A void function may technically return undefined,
but we don’t use or rely on that value

! let x: void;

! x = undefined; // ✅ allowed

🔹 When to use
Functions with side effects (logging, API calls, DOM updates)
When return value is not needed
*/