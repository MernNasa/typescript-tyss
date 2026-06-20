"use strict";
// type annotation for primitive datatypes
{
    let str = "sundari";
    let val = 20;
    let bool = true;
    let x = undefined;
    let res = null;
    let bigval = 12345n;
    let sys = Symbol();
}
// type annotation for non-primitive datatypes
{
    let arr = ['a', 'b', 'c'];
    let obj = { user: "sundari" };
    function demo(a) {
        console.log(a);
    }
    demo('a');
}
