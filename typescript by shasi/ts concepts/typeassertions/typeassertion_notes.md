Type Assertion in TypeScript

Type Assertion means telling TypeScript to treat a value as a specific type.

You are basically saying:

“I know the type better than TypeScript.”

Type assertion does not change the actual value at runtime.
It only affects TypeScript type checking.

1. as Syntax (Most Common)

2. Angle Bracket Syntax

// this type assertions is only for the compile-time only not for the runtime.
// it doesn't convert the datatype

Why Type Assertion is Used
1. When TypeScript Cannot Infer Correctly
let data: unknown = "TypeScript";
console.log((data as string).toUpperCase());
without typeassertion :
    data.toUpperCase(); // Error

2. DOM Elements
let input = document.getElementById("username") as HTMLInputElement;
input.value = "Lavan";



what is Type assertion in TypeScript?
Type assertion in TypeScript is used when the developer knows more about the type of a value than the TypeScript compiler. It helps the compiler treat a value as a specific type without changing the actual runtime value. It is commonly used with DOM elements, unknown types, API responses, and third-party libraries.



special case 

Double type assertion 

let val: number = 100;

let data = val as unknown as string;

number → unknown → string

in data we will get string.

here what happen ts can't bypass the number directly to string so we need to use unknow as a middleware.