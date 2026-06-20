//! interface

// what is interface ?

// In TypeScript, an interface is a way to define the shape of an object—what properties and methods it should have, along with their types.

//! NOTE : interface only for objects refernce datatypes.but type alias we can use for primitive datatypes.


//? in interface we can use the same NAME for multiple times. but in type we can't use the TYPE name More than once.

//! basic example 
// interface USER{
//     username:string,
//     age:number
// }

// let obj:USER={
//     username:"sundari",
//     age:23
// }
// console.log(obj)

//! Optional Properties

// interface USER{
//     username:string,
//     age?:number
// }

// let obj:USER={
//     username:"sundari"
// }
// console.log(obj)

//! Readonly Properties

// interface USER{
//    readonly username:string,
//     age?:number
// }

// let obj:USER={
//     username:"sundari"
// }

// obj.username="mala"


//! Functions in Interfaces

// interface GREET{
//     (name:string):string
// }

// const sayHello:GREET=(x)=>{
//     return `Hello ${x}`
// }

// console.log(sayHello("sundari"))



//! how to make a functions inside the object by interface

// interface PRINTING{
//     ab:string;
//     log:(x:any)=>void;
// }


// let sys:PRINTING={
//     ab:"hello",
//     log:(a)=>console.log(a)
// }
// console.log(sys.ab)
// sys.log("hello")

//! how to make a function optional inside the object by interface

// interface USER{
//     username:string;
//     greet?:(x:string)=>void
// }

// let data:USER={
//     username:"leela",
//     greet:(x)=>console.log(x)
// }

// data.greet?.("hello") // here we are saying if the greet function is exists then call the method else don't call it.


//! interface for arrays

// interface stringArr{
//     [index:number]:string
// }

// let arr:stringArr=['a','b']
// console.log(arr)


//! interface for dynamic objects

// interface USER{
//     [key:string]:any
// }

// let obj:USER={
//     username:"sundari",
//     age:23
// }

// console.log(obj)

//! merging more than one interface



// interface A {
//     username:string
// }

// interface B{
//     age:number
// }

// interface C{
//     a:A;
//     b:B
// }

// let data:C={
//     a:{
//         username:"sundari"
//     },
//     b:{
//         age:23
//     }
// }
// console.log(data)

//! example 2

// interface A{
//     username:string
// }
// interface B{
//     age:number
// }

//! by using type with interface
//! intersection
// type C =A&B // intersection

// let data:C={
//     username:"sundari",
//     age:23
// }
// console.log(data)

//! union 
// type D=A|B // union 

// let data:D={
//     username:"sundari"
// }
// console.log(data)

//! only interface to merge to interfaces

// interface A{
//     username:string
// }
// interface B{
//     age:number
// }


// interface C extends A,B{}

// let data:C={
//     username:"sundari",
//     age:23
// }

// console.log(data)


//! difference b/w type and interface







//! creating a emp object with interface

// interface EMP{
//     ename:string;
//     age:number;
//     job:string;
//     experience:number;
//     skills:string[];
//     address:{
//         place:string;
//         pincode:number;
//     }
// }


//! 2. Recursive Interface

interface Employee {
    name: string;
    subordinates: Employee[];
}

const manager:Employee={
    name:"sundari",
    subordinates:[
        {
            name:"lavan",
            subordinates:[]
        }
    ]
}


//! special case 
// Recursive Types Need a Stop Condition
// if there is no stopping point, the structure can continue forever.

interface Good{
    message:Good|null
}

let da:Good={
    message:{
        message:null
    }
}