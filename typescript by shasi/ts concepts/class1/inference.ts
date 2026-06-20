//! TypeScript automatically identifies (infers) the type of a variable based on its value

{
let str='hello'
str="hii"
// str=100

let num=100
num=300
// num='hii'

let bool=true
bool=false
// bool=10

let a=undefined // default inference is any so it can accept any value 

a="hii"


let x=null // default inference is any so it can accept any value 
x="hello"

let z=1234n

z=34n

// z="hii" 

let sys=Symbol()

sys=Symbol()
// sys="hii"

}


{
    let arr=[] // the default inference is any
    arr.push("hello")
    arr.push(123)

    let arr1=['sundari'] // string []

    arr1.push("leela")
    // arr1.push(12)

    let arr2=[1,2] // number[]
    arr2.push(300)
    // arr2.push('400')

    let arr3=[{user:'sundari'}] // {user:string}[]

    arr3[0].user="mala"

    let obj={a:10,b:'hii'} // {a:number,b:string}
    obj.b="hello"
    obj.a=200

    // this type inference are very useful feature , because no need to define the datatype every time . but sometime this will lead to big issue when we declare a variable but not initilize the value .
       
}


function demo(a:number|string){
if(typeof a ==="string"){
    a.toUpperCase()
}
}
demo("20")