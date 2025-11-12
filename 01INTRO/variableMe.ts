let greetings: string = "hello Elliott";
// define variable name colon type, note types are almost always lowercase, no camel case
let mynum = 6;
mynum.toUpperCase();
// I cannot change a number to uppercase
console.log(greetings);
// Note that if I hover over greetings it says it is a string
greetings = true;
// I cannot assign a value that is not a string


// Number
let userId: number = 334466.4;
// let userId = 334466.4 - typescript will infer that this is a number type.
// Here I an specifying that the userId is specidcally a number type so I now have available a set of built in mumber methods.
userId.toFixed();
userId = "Elliot";
// Typescript will not let me asing a string no a number tpye

// boolean
let isLoggedIn: boolean = false;
// boolean types have a set of built in methods

// ANY
let hero;
// the variable hero is at this point an uknown, I dont know of it is a string, number etc. If I hover over the word hero, typescript is infering that it is a type of any.

export { }




