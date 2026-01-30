//!var->function scoped.
//!var ignores block {} and sticks to the function.
// function test(){
//     if(true){
//     var x=10;
// }

// console.log(x);
// }
// test();

//! let ,const ->block scoped.

// function test(){
//     if(true){
//         let y=20;
//         const z=30;
//         console.log(y)
//     }
//     console.log(y)
//     console.log(z)
// }
// test()

//! hositing:-hosting is javascript's behaviour of moving variable and function declarations to the top of thier scope during the creation phase of execution. 
//! var->hosited+initalized as undefined.

// console.log(a);
// var a=5; //undefined

//!internally
// var a;
// console.log(a);
// a=5;

//! let & const ->hoisted but in temporal dead zone (TDZ)
//! Exists in memory ,but cannot be accessed before declaration. 
// console.log(b);// referenceError.
// let b=10;

//!TDZ =time between entering scope & declaration.

// ! Re- declaration rules.
// var x=1;
// var x=2; // No error
// console.log(x)

// let y=1
// let y=2      //SyntaxError: Identifier 'y' has already been declared
// console.log(y)

//   const y=1
//   const y=2   // SyntaxError
//   console.log(y)

//!Re-assignment
//!var->allowed
// var a=1;
// a=2;
// console.log(a)
//! let->allowed
// let b=1;
// b=2;
// console.log(b)
//! const ->Not allowed.
// const c=1;
// c=2;
// console.log(c) // TypeError

//!global object Attachment (window)
//! var->yes.
var a=




