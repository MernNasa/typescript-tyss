"use strict";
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
    let arr1 = ['a', 'b'];
    let arr2 = ['a', 'b'];
    let arr3 = ['c', 'd'];
    let arr4 = ['a', 1, 'd', 100];
    let arr5 = new Array('a', 'b');
    let arr6 = new Array(10);
    arr6.fill("hello", 0, 10);
    arr6[11] = "tata";
    // console.log(arr6)
    // nested array
    let nes = [['a']];
    console.log(nes[0][0]);
}
