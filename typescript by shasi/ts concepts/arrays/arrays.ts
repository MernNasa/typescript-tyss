// how to define an array
// we can define array in  typescript in 2 ways
//! 1.Using Square Bracket Notation (type[])
// This is the most common and recommended way to declare an array. You specify the data type followed by square brackets

// let fruits: string[] = ['Apple', 'Banana'];

//! 2. Generic Array Type (Array<type>)
// This uses the built-in generic Array type. It is functionally identical to the square bracket syntax but can be more readable when dealing with complex types.

// let ids: Array<number> = [10, 20, 30];

//! 3. Readonly Arrays
// If you want to prevent the array from being modified after creation (no push, pop, etc.), you can use either of these declarations

/*
Notation: let readonlyNames: readonly string[] = ['John'];
Generic: let readonlyIDs: ReadonlyArray<number> = [1, 2];

*/

//! 4. Multi-Type (Union) Arrays

/*
To allow an array to hold multiple types of data, use union types:Example: let mixed: (string | number)[] = ['Apple', 10];

*/

//! 5. Array Constructor (JavaScript legacy)

/*
You can also use the new Array() constructor, which is standard JavaScript behavior, but still requires TypeScript type annotations for safety.
Example: let values: number[] = new Array(1, 2, 3);With Length: let fixedSpace = new Array<string>(10); (creates an empty array with 10 slots)

*/


{
    let arr1:string[]=['a','b']
    let arr2:Array<string>=['a','b']
    let arr3: readonly string[]=['c','d']
    let arr4:(string|number)[]=['a',1,'d',100]
    let arr5:string[]=new Array('a','b')
    let arr6=new Array<string>(10)
    arr6.fill("hello",0,10)
    arr6[11]="tata"
    // console.log(arr6)

    // nested array

    let nes:string[][]=[['a']]

    console.log(nes[0][0])
}





// Array => list 
// can store multiple values in single variable 
//let langauges = ["java" , 19 , true , null , undefined]
// Array literal by default that any type 
// same type of values like only string //
//  how to store same type of data inside array // 
// let languages:string[] = ["java" , "js" , "nodejs" , "python"];
// let courseDuration:number[] = [10 , 20 , 39.1 , 199 , "shashi"]; //
//  Array synatx with types //
//  type[] // 
// let lang:string[] = ["java" , "selenium"]; //
// Array<type> //
//  let Courses:Array<string> = ["java" , "playwright"] //
// type safety // let usersInfo:string[] = ["shashi" , "dixith"]; 
// usersInfo[0] = "maya"; // usersInfo[2] = "test"; //
//  console.log(usersInfo) // usersInfo.push("pooja");//
// appends new elements to the end of an array, and returns the new length of the array. //
// usersInfo.unshift("diwakar"); //
// Inserts new elements at the start of an array, and returns the new length of the array // 
//remove element from the array // 
//  remove last element in th array // 
// usersInfo.pop(); //
// Removes the last element from an array and returns it. // 
//  If the array is empty, undefined is returned and the array is not modified. // 
// usersInfo.shift(); //Removes the first element from an array and returns it. // 
// If the array is empty, undefined is returned and the array is not modified. // 
// Iterating with loop //for loop // 
// for(let i=0; i<languages.length;i++){ 
//  console.log(languages[i]) // 
// } //for of loop way // 
// for(let i of languages){ 
//  console.log(i) // 
// } 
// forEach method only works Array // 
// languages.forEach((lang)=>{ 
// console.log(lang) // })
// let languages:Array<string> = ["java" , "js" , "python" , "ruby" , "php"]; // 
// let str:string = "shashi"; // 
// console.log(typeof languages); //
// object(Array) // 
//  how to iterate array of values // 
// forEach() ->WAY // 
// languages.forEach(function(val){ 
// console.log(val); // });
// forEach is expecting function 
//  Multidimensional arrays //syntax 
//  let arrays:type[][] // let users:string[] = ["shashi"]; 
//  let users1:string[][] = [["shashi"], ["dixith"]]; 
//  console.log(users1[0][0]) // 
//  let users2:number[][][] = [[[10]]] 
//  let users:Array<Array<string>> = [["shashi"]]; 
//  let users1:string[][] = [["users"]] 
// readonly let users:readonly string[] = [ "shashi" , "dixith" , "diwakar"]; 
// users[0] = "shashikunal"; 
// users[1] = "dixith kumar"; 
// users[2] = "diwakar kumar"; 
// console.log(users) 
// let x:(string| number | boolean)[] = ["s" , "x" , 10 , true , null] 
//! objects and tuple , functions 