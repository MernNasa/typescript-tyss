"use strict";
// how to define an array in ts.
Object.defineProperty(exports, "__esModule", { value: true });
//! 1. by using array literals []
// let arr:string[]=['a','b','c']
// console.log(arr)
// arr.push('e') // add a value at last index
// arr.pop() // remove a value at last index
// arr.unshift("new value") // add a value at first index
// arr.shift() // remove a value at first index
// console.log(arr)
//! for loop
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i])
// }
//! for-of
// for(let ele of arr){
//     console.log(ele)
// }
//! forEach 
// arr.forEach((ele)=>{
//     console.log(ele)
// })
//! By using generics
// let arr:string[]=[]
// let arr2:Array<number>=[1,2,3,4,5,6,7]
// console.log(arr2)
// let arr3:Array<string>=['a','b','c','d']
// console.log(arr3)
// let arr :string[]=['a','b','c'] // mutable nature
// arr[1]="new value"
// console.log(arr)
//! readonly arrays
// let readonlyArray:readonly string[]=['a','b','c']
// // readonlyArray.push()
// console.log()
//! union types 
// let arr:readonly (string|number|boolean)[]=[1,'a',true]
// arr.pop()
// let arr:Array<string|number|boolean>=['a',1,true]
//! 2d arrays 
// let arr:any[]=[1,[2]]
{
    let arr = [[3], [35]];
    console.log(arr[0][0]);
}
//# sourceMappingURL=arrays.js.map