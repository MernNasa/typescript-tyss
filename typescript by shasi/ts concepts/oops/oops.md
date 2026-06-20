# Object-Oriented Programming (OOP) is a way of writing code using objects and classes.

Before learning advanced concepts like inheritance, polymorphism, abstraction, etc., you must clearly understand:

1.Class
2.Object
3.Constructor
4.this keyword
5.Methods
6.Access Modifiers

# 1. What is a Class?

A class is a blueprint/template for creating objects.

Think like this:

# Class = Design of a car
# Object = Real car created from that design

A class contains:

# Variables → called properties
# Functions → called methods

Syntax of Class
class ClassName {}

# First Example
class Student {
    name: string = "Sundar";
    age: number = 22;

    study() {
        console.log("Studying...");
    }
}

Understanding Here:

Student → class name
name, age → properties
study() → method



# 2. What is an Object?

An object is a real instance created from a class.

Creating Object
let s1 = new Student();

Here:

--> new keyword creates object
--> s1 is object

Accessing Properties & Methods
--> console.log(s1.name);
--> console.log(s1.age);

--> s1.study();

# Complete Example
class Student {
    name: string = "Sundar";
    age: number = 22;

    study() {
        console.log("Studying...");
    }
}

let s1 = new Student();

console.log(s1.name);
console.log(s1.age);

s1.study();



# Problem in Previous Example

Every student gets same values:

name = "Sundar"
age = 22

What if we want different students?

That is why we use a constructor.


# 3. Constructor

A constructor is a special method used to initialize object values.

It automatically runs when object is created.

Syntax: 
constructor() {}

# Example
class Student {
    name: string;
    age: number;

    constructor(n: string, a: number) {
        this.name = n;
        this.age = a;
    }
}

Creating Objects: 
let s1 = new Student("Sundar", 22);
let s2 = new Student("Rahul", 24);

console.log(s1);
console.log(s2);
Output:
Student { name: 'Sundar', age: 22 }
Student { name: 'Rahul', age: 24 }

# Important Points About Constructor
1. Constructor name must be constructor
2. Constructor runs automatically
3. One constructor per class (TypeScript does NOT support multiple constructors directly)



#  4. this Keyword

this refers to the current object.

Why We Need this

Look carefully:

constructor(name: string) {
    name = name;
}

Problem:

Both variables are local variables
Class property is not updated

So we use this.
Correct Version

constructor(name: string) {
    this.name = name;
}

Meaning: currentObject.name = localVariableName


#  5. Methods in Class

Functions inside class are called methods.

Example
class Calculator {

    add(a: number, b: number) {
        return a + b;
    }

    sub(a: number, b: number) {
        return a - b;
    }
}

let c1 = new Calculator();

console.log(c1.add(10, 5));
console.log(c1.sub(10, 5));


#  Method Types

1. Method Without Return
2. Method With Return
3. Method With Parameters



# 6. Access Modifiers

Access modifiers control:

    1.who can access properties
    2.who can modify data

***There are mainly 3 types:***
1.public (Anywhere)
2.private (Only inside same class)
3.protected (Inside class + child class)



# A) public

Default modifier.
Accessible everywhere.
Even if you don't write public,
TypeScript automatically uses public.

*Example*:

class Student {
    public name: string;

    constructor(name:string) {
        this.name = name;
    }
}

let s1 = new Student("Sundar");

console.log(s1.name);



# B) private

Accessible only inside same class.

Example
class Bank {
    private balance: number = 5000;

    showBalance() {
        console.log(this.balance);
    }
}

let b1 = new Bank();

b1.showBalance();

// ERROR
// console.log(b1.balance);

# Why Use Private?

For data security.

Example:
Bank balance
Password
OTP
Internal logic

Should not be accessed directly outside class.


# C) protected

Accessible:
inside same class
inside child class

NOT accessible outside object.


Example
class Parent {
    protected money:number = 1000;
}

class Child extends Parent {

    show() {
        console.log(this.money);
    }
}

let c1 = new Child();

c1.show();

// ERROR
// console.log(c1.money);






# Object Creation Flow Internally

When this runs:
let s1 = new Student("Sundar",22);
Internally:

Step 1
    ⬇️
Memory allocated for object
    ⬇️
Constructor runs
    ⬇️
this points to current object
    ⬇️
Values assigned
    ⬇️
Object returned