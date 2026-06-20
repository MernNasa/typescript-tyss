
//! Type annotation , it is way to  specifing the datatype of a variable explicity.

// type annotation for primitive datatypes

{
let str:string="sundari"
let val:number=20
let bool:boolean=true
let x:undefined=undefined
let res:null=null
let bigval:bigint=12345n
let sys:symbol= Symbol()
}

// type annotation for non-primitive datatypes

{
    let arr:string[]=['a','b','c']
    let obj:{user:string}={user:"sundari"}
    function demo( a:string){
        console.log(a)
    }
    demo('a')

}