//! numeric enums
//! default index values
// enum Status{
//     success,
//     failuer,
//     pending
// }

// let res:Status=Status.success

// console.log(res)

//! assign my custom values
// enum Status{
//     success=200,
//     failuer=404,
//     pending=100
// }
// let res:Status=Status.success

// console.log(res)

//! literal union type 
// type STATUS="success"|"failuer"|"pending"

// let response:STATUS="success"
// console.log(response)

//! string enums
// enum APIRESPONSE{
//     success="success",
//     failure="failure",
//     pending="pending"
// }

// let apires:string=APIRESPONSE.failure
// console.log(apires)



//! reverse mapping

enum STATUS{
    success=200,
    internalservererror=500,
    created=201
}

console.log(STATUS[201]) // created
