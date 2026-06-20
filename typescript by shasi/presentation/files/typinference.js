"use strict";
// Type inference
// compiler itself assign the datatype of a varible by its value.
//! why we need type inference
// to reduce the code
//! primitive datatypes
Object.defineProperty(exports, "__esModule", { value: true });
{
    //! string
    let str = "sundari";
    str = "leela"; // ✅
    // str=true // ❌
    console.log(str);
    //! number
    let num = 10;
    num = 20;
    // num="hello"
    console.log(num);
    //! boolean
    let val = true;
    val = false;
    // val=10
    //! undefined
    let job = undefined; // undefined ----> any
    job = undefined;
    job = "developer";
    job = true;
    job = 20;
    //! null
    let data = null; // null ---->any
    data = ['a'];
    data = "hello";
    data = 10;
    //! bigint
    let bigval = 123456n;
    bigval = 876786n;
    // bigval="hg"
    //! symbol
    let sys = Symbol("hello");
    sys = Symbol("hii");
    //! Note: undefined & null -----> any 
}
//! non-primitive datatypes
{
    let arr = ['sundari', 'leela', 'mala'];
    arr.push('sheela');
    // arr.push(100)
    let res = []; //  []-----> any
    res.push("hello");
    res.push(10);
    let values = ['sundari', 10]; //[string | number]
    values.push('leela');
    values.push(20);
    // values.push(true)
    // let obj={
    //     user:'sundari'
    // }
    // {user:string}
    // obj.user=10
    // let values={} // {}----->{}
    // values.users="sheela"
    // values.age=20
}
//# sourceMappingURL=typinference.js.map