//! functions in typescript

// 1. parameter typing
// 2. return typing & void type & never type
// 3.optional parameter/default parameter/rest parameter
// 4.Anonymous Function and Arrow functions
// 5.generics
// 6.callbacks
// 7.this 
// 8.async functions
// 9.function types
// 10.constructor function


//! 1. parameter typing

// function demo(a:string,b:number){
//     console.log(a)
//     console.log(b)
// }
// demo("abc",12)

//! 2. return typing

// function demo(a:number,b:number):number{
//     return a+b
// }
// demo(10,20)


//! void type (no return values always undefined)
// function demo(x:string):void{
//     console.log(x)
// }
// demo("hello")

//! never type (never returns a values)

// function demo():never{
//     throw new Error("always error")
// }


//! 3.optional parameter's function

// function demo(a:string,b?:string):void{
//     console.log(a)
//     console.log(b)
// }
// demo("a","b")
// demo("a")

//! Rules
//todo Optional parameters must come after required params.

// function demo(a?:string,b:string):void{
//     console.log(a)
//     console.log(b)
// }
// demo("a","b")
// demo("a")




//! default parameter's function

// function demo(x:string="default value"):void{
//     console.log(x)
// }
// demo()
// demo("my value")


//! rest parameters function

// function demo(...num:number[]):void{
//     console.log(num)
// }
// demo(1,2,3,4,5,6,7,8,9,0)
// demo("abc")


//! Anonymous Function

// let sum=function (a:number,b:number){
//     return a+b
// }

// console.log(sum(10,20))

//! Arrow Functions

// let sum=(a:number,b:number):number=>{
//     return a+b
// }
// console.log(sum(10,30))

//! with implicit return

// let sum=(a:number,b:number):number=> a+b 

// console.log(sum(10,30))

//! with single parameter also for type annotation we need the parentheses


// let printVal=(x:string):void=>{
//     console.log(x)
// }


