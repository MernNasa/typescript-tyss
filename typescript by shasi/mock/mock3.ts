// interface Abc {
//   readonly name: string;
// }
// let obj: Abc = { name: "myName" };
// let obj2 = obj as any;
// obj2.name = "qwerty";
// console.log(obj); 
//  console.log(obj2); // ! output?

// Create a Employee type which consists of the following properties 1. empId - numeric or alpha-numeric 2. eName - firstName, middleName and lastName 3. designation - either of manager, employee, intern 4. wing - either of two IT or nonIT 5. experience - it has to be 0-5 or 5-10 or 10-15 or 15+

type EMP={
    empId:number|string;
    ename:[firstname:string,middlename:string,lastname:string]
    des:"manager"|"employee"|"intern";
    wing:"IT"|"NON-IT";
    experience:"0-5"|"5-10"|"10-15"|"15+"
}

// let obj:EMP={
//     empId:"typ123",
//     ename:["m","sundari","kumari"],
//     des:"employee",
//     wing:"IT",
//     experience:"10-15"
// }
// console.log(obj)



interface DATA{
    [index:number|string]:string|any
}

let arr:DATA=["abc","efg"]

let obj:DATA={
    user:"abc"
}