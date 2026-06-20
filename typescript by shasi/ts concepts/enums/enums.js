"use strict";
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
var STATUS;
(function (STATUS) {
    STATUS[STATUS["success"] = 200] = "success";
    STATUS[STATUS["internalservererror"] = 500] = "internalservererror";
    STATUS[STATUS["created"] = 201] = "created";
})(STATUS || (STATUS = {}));
console.log(STATUS[201]); // created
