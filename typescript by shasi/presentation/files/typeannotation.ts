
//! primitive datatypes
{

    let str:string="sundari"
    let age:number=23
    let job:boolean=true
    let love:undefined=undefined
    let salary:null=null
    let bigvalue:bigint=123456n
    let sys:symbol=Symbol()

}

//! non-primitive datatypes

{
    let arr:string[]=['a','b','c']

    let obj:{user:string}={ user:"sundari"}

    function add(a:number,b:number){
        console.log(a+b)
    }
    add(10,20)
    // add(10,"hii")

    function demo():string{
        return ""
    }
    console.log(demo())


    function printing(x:string):void{
        console.log(x)
    }

    


    printing("hello")
}