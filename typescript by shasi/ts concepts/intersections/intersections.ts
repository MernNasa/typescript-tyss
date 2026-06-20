//! 1.Intersection with Type Alias
// type A = {
//     name: string;
// }

// type B = {
//     age: number;
// }

// type C = A & B;

// let data:C={
//     name:"sundari",
//     age:23
// }
// console.log(data)


//! Intersection with Interface

// interface Person {
//     name: string;
// }

// interface Employee {
//     salary: number;
// }

// interface Manager extends Person, Employee {
//     dept: string;
// }

// let m: Manager = {
//     name: "John",
//     salary: 70000,
//     dept: "IT"
// }


//! Intersection with Same Property

// type A={
//     id:string
// }

// type B={
//     id:number
// }

// type C=A&B

// let data:C={
//     id:12
// }

//! here id: number & string
// so it becomes never 
// Because no value can be both number and string.


//! Intersection with Functions

// type A={
//     greet():void
// }
// type B={
//     print():void
// }

// type C=A&B

// let data:C={
//     greet(){
//         console.log("hello")
//     },
//     print(){
//         console.log("printing function")
//     }
// }


//! Intersection with Union Types
// type A = {
//     name: string;
// }

// type B = {
//     age: number;
// }

// type C = {
//     city: string;
// }

// type Result = (A | B) & C;

// let data1:Result={
//     name:"sundari",
//     city:"bbsr"
// }

// let data2:Result={
//     age:23,
//     city:"bangalore"
// }
//! Function Intersections (Function Overloading Style)
// type A = (x: string) => void;
// type B = (x: number) => void;

// type C = A & B;


// let demo:C=(x)=>{
//     console.log(x)
// };

// demo("hello")
// demo(39)

//! Optional + Required Property

// type A = {
//     name?: string;
// }

// type B = {
//     name: string;
// }

// type C = A & B;

// let data:C={
//     name:"h"
// }
// ✅ Required wins over optional.

//! Readonly + Normal Property

// type A = {
//      id: number;
// }

// type B = {
//     readonly id: number;
// }

// type C = A & B;

// let data:C={
//     id:30
// }

// data.id=40
// console.log(data)
// causes TypeScript to merge properties structurally, and the writable version overrides the readonly restriction.
// So this becomes:
// {id: number}
// not {readonly id:number}

//! Array Intersections
// type A = string[];
// type B = number[];

// type C = A & B;
// this is not possible because string and number intersection creates a never type.
// let arr:C=["a",1]

//! any in Intersection
// type A=any & string -----> any wins
//! unknown in Intersection
// type A =unknown &string ----> string wins 
// let val:A=23

// type A =unknown &number ---->number wins

//! never in Intersection

// type A=never & string -----> never wins 
// let val:A="hello"
//?  Because never destroys everything in intersection.

