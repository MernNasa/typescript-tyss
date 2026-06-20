// Javascript

//! variable

// 1. var
// var x=10

// // 2.let

// let y=30

// // 3. const

// const z=50

// // 4. without var let const

// a=100 // not to use


//! literals
//  fixed values 


// 1. primitive datatypes (single valued datatypes | valued based datatypes | immutable datatypes)
    // 1 string
    // 2.number
    // 3.boolean
    // 4.undefined
    // 5.null
    // 6.bigInt
    // 7.symbol

// 2. non-primitive datatype (multi valued datatypes | reference based datatypes | mutable datatypes)
    // 1.Array
    // 2.object
    // 3.functions
    // 4.class


//! var | let | const

// D
// I

//! var
// var  x; // D ✅

// x=10 // I ✅

// var y=30 // D&I ✅ 

// y="hello" // RI ✅ 

// var x; // RD ✅ 

// var x=true  // RD & RI ✅


//  var password="1234"

// password="mypassword"

// var password=123


//! let  es-6

// let x; //D ✅ 

// x=20 // I ✅ 

// let y=40 // D&I ✅ 

// y="hello" // RI ✅ 

// // let y; // RD ❌

// // let y=true // RD & RI ❌


//! const

// const x; // D ❌

// x=10 I ❌ 

// const x=10  // D&I ✅
//  x="hello" // RI ❌
// const x;  // RD ❌
// const x=true // RD&RI ❌


//! scopes 

// 1.global scope
// 2.block level scope
// 3.function scope

//! 1.global scope (var | let | const)

// var x=10
// let y=20
// const z=30

// console.log(x)
// console.log(y)
// console.log(z)

// console.log("-----")
// if(true){
//     console.log(x)
// console.log(y)
// console.log(z)
// }

// function demo(){
//     console.log(x)
// console.log(y)
// console.log(z)
// }
// demo()