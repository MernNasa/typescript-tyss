// Array Destructuring






// let arr:(string|number)[]=['sundari',23,"female","sundari@gmail.com"]
// let [username,age,gender,email=""]=arr
// let [x,y,z,a]=arr

// console.log(username)
// console.log(age)
// console.log(gender)
// console.log(email)

// let [a,b,...c]=arr
// console.log(a)
// console.log(b)
// console.log(c)

// let [a,,c]=arr
// console.log(a)
// console.log(c)

//! object

// type OBJ={
//     username:string;
//     age:number;
//     gender:"Male"|"Female"|"others";
//     email:string;
//     job:true|false;
//     mobile?:number
// }
// let obj:OBJ={
//     username:"sundari",
//     age:23,
//     gender:"Female",
//     email:"sundari@gmail.com",
//     job:true,
//     mobile:998877665544
// }

// let {username:user,age,gender,email,job,mobile=123456789}=obj
// console.log(user)
// console.log(age)
// console.log(gender)
// console.log(email)
// console.log(job)
// console.log(mobile)

//! complex data 

// let data=["a",{user:"sundar",friends:["mala","sheela"]}] as const
// let [x,{friends}]=data
// console.log(x)
// console.log(friends)

//! modules

//1. commonjs modules ---> require & module.export


//2. es6 modules (2016) ----> import & exports  ✅

// a.Named Import & Named export
// b.Default Import & Default export

// a.Named Import & Named export

//! named import (we can't cahnge the names)
// import { add, count, data } from "./A.js";
// import type { OBJ } from "./A.js";

//! default import   (we can change the name)
// import X from "./A.js"
// console.log(add(30,40))

// console.log(count)
// console.log(data)

// let res:OBJ={
//     username:"mala",
//     age:400,
//     role:"Admin"
// }
// console.log(res)
// X()


//! oops concepts
// 1. class
// 2. object
// 3. this keyword
// 4. methods
// 5.constructor
// 6.Access modifier

// 1. class

// syntax:
// class className{

// }
// 1. variables---> properties
// 2. functions ---> methods


// class Demo{
//     name:string="sundari"
//     printData():void{
//         console.log("print Data method")
//     }

// }

// const d1=new Demo();
// const d2=new Demo()
// d1.printData()

// console.log(d1.name)
// console.log(d2.name)

//! this keyword ---> current object
//! constructor


// class Calculator{
//     add(a:number,b:number):number{
//         return a+b
//     }
//     sub(a:number,b:number):number{
//         return a-b
//     }
// }
// const t1=new Calculator()
// console.log(t1.add(10,30))
// console.log(t1.sub(30,10))


class Car
