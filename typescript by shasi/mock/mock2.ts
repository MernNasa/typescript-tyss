let data:(string|number)[][]=[["id",1,],["abc",2]]

console.log(data[1][0])

let obj:{id:number;user:string;role?:string}={
    id:1,
    user:"sundari"
}

// let x:Object;
// x={}
// x=[]
// x=""



type A={
    id:number
}


type B={
    username:string
}

type C =A&B 

let z:C={
    id:12,
    username:"sundari"
}

console.log(z)


interface USER{
    id:number
}

interface USER{
    username:string
}




// type PROFILE=USER&EMP

// interface PROFILE extends USER , EMP{

// }
