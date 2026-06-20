"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//! primitive datatypes
{
    let str = "sundari";
    let age = 23;
    let job = true;
    let love = undefined;
    let salary = null;
    let bigvalue = 123456n;
    let sys = Symbol();
}
//! non-primitive datatypes
{
    let arr = ['a', 'b', 'c'];
    let obj = { user: "sundari" };
    function add(a, b) {
        console.log(a + b);
    }
    add(10, 20);
    // add(10,"hii")
    function demo() {
        return "";
    }
    console.log(demo());
    function printing(x) {
        console.log(x);
    }
    printing("hello");
}
//# sourceMappingURL=typeannotation.js.map