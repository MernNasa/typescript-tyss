//! type alias
//! 1.Better Readability
//! 2.Code Reusability
//! 3. Better Manintainability




//! 1.primitive datatypes
//! 2.objects
//! 3.functions



//! 1.primitive datatypes
    // a. string
// type STR=string

// // let user1:string="sundari"
// // let user2:string="mala"

// let user1:STR="sundari"
// let user2:STR="mala"

// console.log(user1)
// console.log(user2)

//! b.number

// type AGE=number

// let user1Age:AGE=23
// let user2Age:AGE=50

// console.log(user1Age)
// console.log(user2Age)

//! c.boolean

// type RESULT=boolean

// let user1Status:RESULT=true


//! 2.objects

// type USER={
//     username:string;
//     age:number;
//     address:{
//         place:string;
//         pincode:number
//     }
// }

// let person1:USER={
//     username:"sundari",
//     age:23,
//     address:{
//         place:"heaven",
//         pincode:12345
//     }
// }


// console.log(person1)


// let person2:USER={
//     username:"mala",
//     age:25,
//     address:{
//         place:"hell",
//         pincode:14321
//     }
// }
// console.log(person2)

//! 3. functions

// type ADD=(x:number,y:number)=>number

// let sum:ADD=(a,b)=>{
//     return  a+b
// }

// console.log(sum(10,20))

// let addNumbers:ADD=(x,y)=>{
//     return x+y
// }

// console.log(addNumbers(1,2))

//! special case (interview purpose)

// type A={
//     username:string
// }

// type B={
//     age:number
// }

//! intersection

// type C=A&B 

// let data:C={
//     username:"sundari",
//     age:23
// }
// console.log(data)

//! unions

// type D=A|B 

// let res:D={
//     age:34
// }
// console.log(res)


//! optional properties with type alias

// type USER={
//     user:string;
//     age?:number
// }

// let user1:USER={
//     user:"sundari",
//     age:23
// }
// let user2:USER={
//     user:"mala"
// }

// type A={
//     a:string
// }
// type A={
//     b:number
// }


//! interface 

// interface USER{
//     user:string;
//     age:number
// }

// interface USER{
//     role:string
// }

// let user1:USER={
//     user:"sundari",
//     age:34,
//     role:"admin"
// }

//! optional properties in interface 

// interface EMP{
//     ename:string;
//     sal:number;
//     age?:number
// }

// let e1:EMP={
//     ename:"sundari",
//     sal:2333333
// }

//! recursive interface


//  interface Nodes{
//     value:string,
//     children:Nodes|null
//  }

//  let data:Nodes={
//     value:"Root",
//     children:{
//         value:"h1",
//         children:null
//     }
//  }


//! tuples

// let arr:string[]=['a','b'] // array 

// let arr:[string,number]=["a",23]

// console.log(arr[0])
// console.log(arr[1])


// let arr:[string,string]=["a","b"];

// arr[0]="hello"
// arr[1]="hii"
// arr[2]="bye"

//! labled | named tuples


// let arr:[username:string,age:number]=["sundari",23]

// console.log(arr[0])
// console.log(arr[1])

//! special case

// let arr:[string,number]=["abc",123]

// // arr[2]="hello"

// arr.push("hello")

//! type alias with tuples
// let arr:[string]=["a","b"]
// type A=[string,string]

// type B=[number,number]

// type C=A&B   
//  string & number  -----> never
// let arr:C=["a","b",1,3]

// type A=[string|number,string|number,boolean]

// let arr:A=["a","b",true]
// let arr1:A=[1,3,false]

//! tuples with functions

// type A=(x:[string,number])=>void

// const demo:A=(x)=>{
//     console.log(x)
// }
// demo(["a",12])
// demo([2,"v"])


// type A=()=>[string,number]

// const demo:A=()=>{
//     return ["abc",12]
// }
// demo()

// type A=readonly [string,number]
// let arr:A=["abc",123]

// arr[0]="sundari"
// console.log(arr)



//! unions 

//! unions with variables

// let str:string|number

// str="abc"
// str=10

//! unions with array

// let arr:(string|number)[]=['a','b','b',12]

//! unions with tuples

// let arr:[string|number,number]=[23,12]

// arr=["abc",123]

//! unions with function parameters

// function demo(x:string|number):void{

// }
// demo("abc")
// demo(10)

//! unions with function return statements

// function demo():string|number{
//     return "123"
// }
// demo()

//! unions with type alias

// type A=string
// type B=number

// type C=A|B 

// let val:C
// val="abc"
// val=123

//! unions with objects

// type A={
//     a:string
// }

// type B={
//     b:number
// }

// type C=A|B 


// let obj:C={
//     a:"abc"
// }

//! unions with interface

// interface A{
//     a:string
// }
// interface B{
//     b:number
// }
// type C=A|B 

// let obj:C={
//     a:"abc",
//     b:12
// }



//! special case in unions

//! literal unions with variables

//! fixed values to a variables

// let str:"abc"|"efg";

// str="efg"

//!  literal unions with type alias

// type GENDER="male"| "female"|"others"


// let genders:GENDER;

// genders="male"
// genders="female"
// genders="others"
//!  literal unions with interface

// interface API{
//     status:"success"|"failure"|"pending"
// }

// let res:API={
//     status:"pending"
// }


//! type assertions
//? is only for compiler

// 1. as type  
// 2. angle Brackets type 
// 3. Double assertions type
// 4. Non-null assertions type

//! 1. as type  new 

// let val:unknown="abc"
// console.log((val as string).toUpperCase())

//! 2.Angle Brackets type 

// let value:unknown="abc"

// console.log((<string>value).toUpperCase())


//! 3.Double assertions type

// let val=123 as unknown as string
// console.log(val.toUpperCase()) 


//! 4.Non-null assertions type
// let input =document.getElementById("username")!
// console.log(input)



//! enums with  default values

// enum STATUSCODE{
//     success, // 0
//     error, //1
//     pending //2
// }

// console.log(STATUSCODE.success) // 0
// console.log(STATUSCODE.error) // 1
// console.log(STATUSCODE.pending) // 2


// enum  APIRESPONSE{
//     success=200,
//     error=500,
// }

// console.log(APIRESPONSE.success) // 200
// console.log(APIRESPONSE.error) // 500

//!  functions in ts

// function demo(x:number){
//     console.log(x)
// }
// demo(10)

//! function with return

// function demo (x:number,y:number):number{
//     return x+y
// }
// demo(10,20)

// function demo():string{
//     return "hello"
// }
//! not returning void

// function demo(x:string):void{
//     console.log(x)
// }

//! never functions
// function demo():never{
//     throw new Error("any error")
// }


//! parameters functions

// function demo(x:string):string{
//     return x
// }
// demo("hello")

//! optional parameters
// function demo(x:string,y?:number){
//     return x
// }
// demo("hello",12)
// demo("abc")

//! note 
// optional parameters are not allowed before the required parameters
// function demo(x?:string,y:string){
//     console.log(x)
//     console.log(y)
// }

// demo(undefined,"a")

//! default parameters function

// function add(a:number,b:number=0){
//     console.log(a+b)
// }
// add(10,30)

//! rest parameters functions

// function demo(...rest:any[]){
//     console.log("some data")
// }

// demo("a")
// demo("a","b")
// demo("a","b","c",12)

//! Note
//! rest parameter should be the last parameter in the list
// function demo(...rest:number[],a:string){
//     console.log(a)
//     console.log(rest)
// }
// demo("a",1,2,3,4,5,6,7,8)

//! arrow functions
//! higher order function 
//! callback functions
//! 

//! promise 

// promise is an object that represents a future value.
//! API cals
//! Database operations
//! File handling
//! timers
//! Async operations


//! promise states

// 1. pending ----> initial
// 2. success -----> reslove ---->then block
// 3. failure -----> reject -----> catch


/*
 callback hell

getData(
    ()=>{
        ()=>{
            ()=>{
                ()=>{
                    ()=>{}
                }
            }
        }

})


*/

//! how promise will create
let age=3
const data=new Promise((reslove,reject)=>{
    if(age>18){
        reslove("you are eligible to vote")
    }
    else{
        reject("You are not able to vote")
    }
})

// console.log(data)

//! handle a promise 

// then and catch 

data.then((res)=>{
    console.log(res)
}).catch((err)=>{
    console.log(err)
}).finally(()=>{
    console.log("")
})






// async and await

async function demo() {
   const res= await data
   console.log(res)
}
demo()
