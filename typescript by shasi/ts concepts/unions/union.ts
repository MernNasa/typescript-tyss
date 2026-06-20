//! Unions
//A union type allows a variable, parameter, or property to hold multiple possible data types using the | operator.


//! with a variables

// let val:(string|number);

// or

let val:{}

val="hello"

val=30

// val=true not possible 

// Function with Union Type
function printId(id: string | number) {
    console.log(id);
}

//! Union with Arrays

// let arr: (string | number)[];

// arr = ["A", 10, "B", 20];

let arr:string[]|number[]

arr=[1,2,3,4]

arr=['a','c','b']





//! Union in Type Alias
// type A=string|number

// let x:A="hello"
// x=20



//! Literal Union Type
//! what is Literal Union Type 
//? A Literal Union Type in TypeScript means a variable can contain only a fixed set of exact values.

type STATUS = "success" | "error" | "loading";

let apiStatus: STATUS;

apiStatus = "success";
apiStatus = "loading";
// apiStatus="completed" // error , because we can't assign the value
//! This is called a Literal Union Type.
//! Very common in real projects.

/*
!  Real-Time Usage

Literal union types are heavily used in:

API status
Button variants
Themes
User roles
Directions
Game states

*/



//! Union vs Any

// Using any no type safety
// Using Union Only allowed types are accepted.o union types are much safer than any.




//! interview position


// type OBJ={
//     user:string;
//     profile:string|number
// }

// let user1:OBJ={
//     user:"sundari",
//     profile:"hello"
// }
// let user2:OBJ={
//     user:"leela",
//     profile:12
// }

//! union with objects
let obj:{user:string}|{age:number};

obj={
    user:"hello"
}

obj={
    age:23
}

obj={
    user:"sundari",
    age:23
}

//! literal Unions with interface

// interface APIRESPONSE {
//     status:"success"|"error"|"loading"
// }

// let res:APIRESPONSE={
//     status:"success"
// }