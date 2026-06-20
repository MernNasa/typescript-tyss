"use strict";
//! any
//! unknow
//! void
//! never
Object.defineProperty(exports, "__esModule", { value: true });
//! 1. any
// let a:any;
// a='sundari' // ✅
// a=200 // ✅
// a.toUpperCase()
// // a=true // ✅
//! no type checking before use
//! Note : not use any more in the code.
//! unknow
// same as any but before use we have check the datatype | type norrowing
let b;
b = "hello";
// b=10
// b=true
// if(typeof b === "string"){
//    console.log( b.toUpperCase())
// }
// if(typeof b === 'number'){
//     console.log(b)
// }
// if(typeof b === 'boolean'){
//     console.log("this is boolean datatype")
// }
//! difference b/w any and unknow
// any without type check we can use
// unknow we have to type check before use
//  for any,we can assign any datatype
//  for unknow , we can assign any datatype
//! note: always , we need to use unknow datatype only. avoid any datatype.
// Using any, create a variable that can store string, number, and boolean values
// let val:any;
// val="sundari"
// val=23
// val=true
// console.log(val)
// Using unknown, create a variable and safely convert it before using it.
// let data:unknown;
// data="sundari"
// data=23
// data=true
// if(typeof data === 'string'){
//     console.log(data.toUpperCase())
// }
// if(typeof data ==='number'){
//     console.log(data+100)
// }
// if(typeof data === 'boolean'){
//     console.log("i am happy")
// }
// 1.Create a function that prints a message but returns nothing using void.
// function PrintResults():void{
//     console.log("today election results")
// }
// PrintResults()
// 2.Create a function that always throws an error using never.
// function ErrorsCode():never{
//     throw new Error("somthing went wrong")
//     // any code 
// }
// ErrorsCode()
// // any code 
// 3.Using unknown, create a function that checks if the input is a string and returns its length. 
// function getLength(input:unknown):number{
//     if(typeof input === 'string'){
//         return input.length
//     }
//     return 0
// }
// console.log(getLength(1234))
//# sourceMappingURL=specialDatatypes.js.map