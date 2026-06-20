"use strict";
// object creation in typeScript
//! 1. Using Object literals
/*

let obj:{
    username:string;
    age:number;
}={
    username:"sundari",
    age:23
}
console.log(obj)


*/
//! optional properties in object
//! 
// let user:{
//     s_name:string;
//     s_age?:number;
//     s_emial?:string;
// }
// user={
//     s_name:"sundari"
// }
// console.log(user)
//! readonly properties
// let user:{
//     readonly s_name:string
// }
// user={
//     s_name:"sundari"
// }
//  user.s_name="leela" // Cannot assign to 's_name' because it is a read-only property
// console.log(user)
//! type Alias
// Type Alias in TypeScript is used to create a reusable custom name for any type such as objects, unions, functions, or primitives, improving code readability and maintainability.
/*
It helps improve:

Readability
Reusability
Maintainability of code.

We can create aliases for:

Primitive types
Object types
Function types
Union types
Tuple types
Complex custom types

*/
// {
//! type alias for string
// type str =string
// let username:str="sundari"
// console.log(username)
//! type alias fro number
// type ID=number
// let userId:ID =123
// console.log(userId)
//! type alias for boolean 
// type status=boolean
// let output:status=false
// console.log(output)
//! type alias for objects
// type USER_OBJ={
//     username:string;
//     age:number;
//     gender:string;
//     address?:ADDRESS
// }
// type ADDRESS={
//     palce:string,
//     pincode:number
// }
// const data1:USER_OBJ={
//     username:"sundari",
//     age:23,
//     gender:"female"
// }
// const data2:USER_OBJ={
//     username:"leela",
//     age:24,
//     gender:"female",
//     address:{
//         palce:"bbsr",
//         pincode:517426
//     }
// }
// console.log(data2)
//! type alias for functions
// type ADD=(a:number,b:number)=>number
// const sum:ADD=(x,y)=>{
//     return x+y
// }
// console.log(sum(20,30))
{
    const demo = (x = "default value") => {
        return x;
    };
    console.log(demo(""));
}
//! intersection of two types 
//!  NOTE: one way inside one type another way we can call 
// type USER={
//     username:string,
//     address:ADDRESS
// }
// type ADDRESS={
//     place:string,
//     pincode:number
// }
// const emp:USER={
//     username:'sundari',
//     address:{
//         place:"bbsr",
//         pincode:12345
//     }
// }
// console.log(emp)
// type USER={
//     username:string
// }
// type ADDRESS={
//     place:string;
//     pincode:number
// }
//! Intersection
// if Intersection done all fields of both type is required
// type EMP=USER & ADDRESS // Intersection
// const emp2:EMP={
//     username:"sundari",
//     pincode:1123,
//     place:"bengaluru"   
// }
// console.log(emp2)
//! union
// if union done all fileds becomes optional , we can use which one we required.
// type DATA=USER|ADDRESS // union
// const value1:DATA={
//     place:"puri",
//     pincode:1234
// }
// const value2:DATA={
//     username:'sundari'
// }
// const value3:DATA={
//     username:"sundari",
//     place:"puri",
//     pincode:1224
// }
// const value4:DATA={
//     username:"leela",
//     pincode:12345
// }
// const value5:DATA={
//     username:"mala",
//     place:"AP"
// }
// console.log(value1)
// console.log(value2)
// console.log(value3)
// console.log(value4)
// console.log(value5)
// }
//! 2.using indirect generics
// note: “Yes, in TypeScript we can define objects using generics through interfaces, type aliases, and classes.
// Generics allow us to create reusable and type-safe object structures.”
// ✅ 1. Generic Object using Interface
// interface Box<T>{
//     value:T
// }
// let numberBox:Box<number>={
//     value:30
// }
// let stringBox:Box<string>={
//     value:"Rectangle Box"
// }
// console.log(numberBox)
// console.log(stringBox)
// ✅ 2. Generic Object using Type Alias
// type Responses<T>={
//     data:T,
//     status:number
// }
// let res1:Responses<string>={
//         data:"some data from the server",
//         status:200
// }
// let res2:Responses<number>={
//     data:400,
//     status:404
// }
// console.log(res1)
// console.log(res2)
// ✅ 3. Generic Object with Multiple Types
