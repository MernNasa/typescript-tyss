// ! Create a type alias called Employee with id, name, and salary. Print the employee details

// type EMP ={
//     id:number;
//     name:string;
//     salary:number
// }

// let emp1:EMP={
//     id:1,
//     name:"sundari",
//     salary:500000
// }

// console.log(emp1)

// !  Create a type alias called User with name as string and age as number. Create one object using it.




// type USER={
//     name:string;
//     age?:number
// }

// let user:USER={
//     name:"sundari",
//     age:23
// }
// console.log(user)
 
 // 2. Create a type alias called Product with title, price, and inStock. Then create two products.

//  type PRODUCT={
//         title:string;
//         price:number;
//         instock:boolean
//  }

//  let item1:PRODUCT={
//     title:"car",
//     price:1000000,
//     instock:true
//  }

//  let item2:PRODUCT={
//     title:"cricket bat",
//     price:15000,
//     instock:true
//  }
//  console.log(item1)
//  console.log(item2)

//! recusive interface
// interface USER{
//     username:string;
//     age?:USER
// }


// let person:USER={
//     username:"a",
//     age:{
//         username:"b"
//     }
// }


//! Create a type alias for a Car object with brand, model, and year. Create an array of 3 cars 

// type CAR={
//     brand:string;
//     model:string,
//     year:number
// }

// let carslist:CAR[]=[
//     {
//         brand:"abc",
//         model:"y",
//         year:2001
//     },
//     {
//         brand:"abc",
//         model:"y",
//         year:2001
//     },
//     {
//         brand:"abc",
//         model:"y",
//         year:2001
//     }
// ]

//! Create a type alias called Student where name is string and marks is number[]. Store marks of 5 subjects

// type STUDENT={
//     name:string;
//     marks:number[]
// }

// let student1:STUDENT={
//     name:"sundari",
//     marks:[55,65,67,80,70]
// }

//! Create a nested object with name and address containing city and pincode. Add types for everything 


// type USER={
//     username:string;
//     address:{
//         pincode:number;
//         city:string
//     }
// }

// let u1:USER={
//     username:"sundari",
//     address:{
//         pincode:654321,
//         city:"hyb"
//     }
// }