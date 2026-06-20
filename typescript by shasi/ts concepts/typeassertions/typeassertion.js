"use strict";
//! Type assertion in TypeScript is used when the developer knows more about the type of a value than the TypeScript compiler. It helps the compiler treat a value as a specific type without changing the actual runtime value. It is commonly used with DOM elements, unknown types, API responses, and third-party libraries.
//! with as 
// let val:any=123
// console.log(val.toUpperCase())  //-----> it will through error in runtime
// console.log((val as string).toUpperCase()) // type assertion we are doing with as
//! with Angle brackets
// let val:unknown=123
// console.log((val as string).toUpperCase())
// let val:any=<number>123
// console.log(val.toUpperCase())
//! as type
let val = "abc";
console.log(val.toUpperCase());
//! angle brackets type
let value = "abc";
console.log(value.toUpperCase());
//! double assertions type
let str = "123";
//! non-null assertion type
let ele = document.getElementById("username");
console.log(ele.value);
