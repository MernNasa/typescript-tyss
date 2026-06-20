// export{}
// function demo(a:number,b:number):void{
//     console.log(a+b)
// }
// demo("10","20")

{
    let a:String=new String("hello");
    let b:String=new String("hello");   
    console.log(a===b)

    let arr:string[]=["hello","hii"]
    console.log(arr)

    let obj:{username:string,age:number,hobbies:string[]}={
        username:"sundari",
        age:23,
        hobbies:["a","b"]
    }
    console.log(obj)

    let data:{user:string,age:number}[]=[{user:"a",age:32},{user:"c",age:2}]
    console.log(data)
}