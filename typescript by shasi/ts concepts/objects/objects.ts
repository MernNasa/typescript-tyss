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
