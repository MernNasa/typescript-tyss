Unions

A union type allows a variable, parameter, or property to hold multiple possible data types using the | operator.


1.unions with a variables   ---> let x: string | number
2.unions with Function Parameter ---> fn(id: string | number)
3.unions with Function Return --> fn(): string | number
4.Union with Arrays --->(string | number)[]
5.Union with objects properties ---> {id: string | number}
6.union with objects ---> A | B
7.Union in Type Alias ---> type ID = string | number
8.Literal Union Type --->  "on" | "off"
9.Literal Union in Interface ---> status: "success" | "error"
10.Union with Tuple --> [string|number, number | boolean]
11.Union with Generic----> Array<string | number> 

12.Union with keyof ---> keyof A | keyof B
13.Union with Enums ---> enumValues | string
14.Discriminated Union



Why Literal Types Are Useful

They help:

1.Restrict invalid values
2.Improve auto-completion
3.Improve type safety
4.Avoid bugs
5.Create enums-like behavior



1. Variable Union
let value: string | number;


2. Function Parameter Union
function print(id: string | number) {}

3. Function Return Union
function demo(): string | number {
    return 10;
}

4. Union with Arrays
let arr: (string | number)[];

5. Union with Object Properties
let obj: {
    id: string | number;
};

6. Union Between Objects
type A = {name: string};
type B = {age: number};

let data: A | B;

Union Between Interfaces
interface Admin {
    role: string;
}

interface User {
    age: number;
}

let person: Admin | User;

7. Union in Type Alias
type ID = string | number;


8. Literal Union Type
type STATUS = "success" | "error";




9. Literal Union in Interface
interface API {
    status: "loading" | "success";
}

10. Tuple Union
let data: [string, number | boolean];

data = ["A", true];

11. Generic Union
let promise: Promise<string | number>;


12. Union with keyof
type A = {
    name: string;
};

type B = {
    age: number;
};

type Keys = keyof A | keyof B;


13. Union with Enums
enum STATUS {
    SUCCESS,
    ERROR
}

let state: STATUS | string;


15. Discriminated Union ⭐ VERY IMPORTANT
interface Success {
    type: "success";
    data: string;
}

interface Error {
    type: "error";
    message: string;
}

type Response = Success | Error;








What {} Actually Means in TypeScript
let val: {};

means:

“Any NON-NULL and NON-UNDEFINED value”

So these are allowed:

val = "hello";
val = 30;
val = true;
val = [];
val = {};
val = () => {};

Why String and Number Work

Because:

"hello" is an object wrapper type internally (String)
30 is wrapped as Number
TypeScript treats primitives as assignable to {}

So {} is very broad.



If You Want Only Objects

Use:

let val: object;

Now:

val = {};      // valid
val = [];      // valid
val = () => {} // valid


Difference Table
Type	Allows Primitive?	Allows Object?
{}	        ✅ Yes	        ✅ Yes
object	    ❌ No	        ✅ Yes
Object	    ✅ Mostly	    ✅ Yes