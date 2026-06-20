//! tuples 

// ! what is tuples in TypeScript
// In TypeScript, a tuple is a specialized type of array that has a fixed number of elements where each element has a specific, known type

// key features
/*
Fixed Length: A tuple knows exactly how many elements it should contain.
Ordered Types: Each position in the array is tied to a specific type. 
For example, a [string, number] tuple must always have a string first and a number second.

Type Safety: TypeScript will throw an error if you try to assign values in the wrong order or access an index that hasn't been declared

*/
//! when to use tuple
    //? 1. order matters
    //? 2.fixed datatype orders and size 
//! NOTE:
// 1. tuples are mutable.but fixed in size and fixed datatype format.
// 2. but array methods like push and pop etc will work. but index manipulation is not allowed.
//! short form---> tuples are strictly index based one.

// let tupleExample:[string,number]=["abc",12]
// tupleExample.push("hello")
// tupleExample[0]="efg"
// tupleExample[1]=10
// tupleExample[2]="hello"
// console.log(tupleExample)

//! with type alias
// type MARKS=[number,number,number,number,number];

// let marks:MARKS=[100,12,45,65,76]


//! push method
// marks.push(45)

// console.log(marks)



//! tuple with readonly

// let arr:readonly[string,number]=["sundari",23]

// arr[0]="mala" // here we can re assign the value if we want to stop make it readonly

//! nested tuple 

// let nestedtuple:[string,[string,[boolean]]]=["abc",["abc",[true]]]

// console.log(nestedtuple[1][1][0])


//! optional values inside a tuple

// let arr:[string,number?]=["abc"]
// console.log(arr)


//! Named tuples 

//? Named tuples in TypeScript improve readability by labeling tuple positions. They do not create object properties and are still accessed using indexes because tuples are internally arrays.

// let user:[username:string,age:number,status:boolean]=['sundari',23,true]
// console.log(user[0])

//! NOTE it stores like a object, but we can access the values through index only.

//! optional labels inside the named tuples
// let user:[username:string,age:number,status?:boolean]=["sundari",23]
// console.log(user)



//! tuples inside an array

// let users:[string,number][]=[["a",1],["b",3]]


// console.log(users)


//! interface with tuples 
// interface USER{
//     0:string;
//     1:number
// }
// let user:USER=["abc",12]



//! tuples in functions 

// type USER=[string,number]
// function demo(u:USER):void{
//     console.log(u)
// }
// demo(['a',12])

// function demo(u:USER):USER{
//     return u;
// }
// demo(['a',12])



//! forced tuple