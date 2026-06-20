// class demo{
//     name:string="sundari"
//     age:number=23
// }
// const d1=new demo()
// console.log(d1.name)

//! constructor with parameters
// class Demo {
//     name:string=""
//     age:number=0
//     constructor(name:string,age:number){
//         this.name=name;
//         this.age=age
//     }

//     printData(){
//         console.log({
//             username:this.name,
//             age:this.age
//         })
//     }
// }

// const u1=new Demo("Sundari",23)
// u1.printData()


//! constructor with public parameters

// class PERSON {
//     constructor(public name:string,public age:number,public email:string){
//         this.name=name;
//         this.age=age;
//         this.email=email;
//     }
//     printData(){
//         console.log({
//             username:this.name,
//             age:this.age,
//             email:this.email
//         })
//     }
// }

// const p1=new PERSON("sundari",23,"sundari@gmail.com")
// p1.printData()


interface Animal {
  name: string;
  sound(): void;
}

class Dog implements Animal{
    constructor(public name:string){
        this.name=name
    }
    sound(): void {
        console.log("Dog barks Bow Bow")
    }
}
const a1=new Dog("Dogesh")
a1.sound()