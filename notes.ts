let username: string = "Dhruv";
let age: number = 19;
let  isStudent:boolean = true;

age = 20;
//age = "20"; // Typeerror 

// basic syntax = 
// let {var} : {type} = {value};

// In typescript numbers include both integers and floats.

let marks = [90, 80, 70, 60]; // type inference normally in javascript, but in typescript it will be inferred as number[]

let marks: number[] = [90, 80, 70, 60]; // explicit type annotation

let flags: boolean[] = [true, false, true];

let names: string[] = ["Dhruv", "John", "Jane"];

// But How does this help?

let marks : number[] = [90, 80, 70, 60];

// Now if we try to push a string into the marks array, TypeScript will throw an error.
marks.push("A"); // Type-error: Argument of type 'string' is not assignable to parameter of type 'number'.
marks.push(100); // This is fine, as 100 is a number.
