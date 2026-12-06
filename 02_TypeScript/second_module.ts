function sum(numbers : number[]): number {
    let total: number = 0;

    for (const n of numbers) {
        total = total + n;
    }
    return total;
}

console.log(sum([23,34,56]));


let value: any = 10;

value = "Hello";
value = true;
value = [1, 2, 3];

// "any" disables type checking, allowing the variable to hold values of any type. This can lead to potential runtime errors if not handled carefully. It's generally recommended to use specific types or union types instead of "any" to maintain type safety in TypeScript.

let items: any[] = [10, "Hello", true, [1, 2, 3]];

items.push("World");

//Any is risky ,  the incorrect type can be assigned to the variable, leading to potential runtime errors. It's better to use specific types or union types to ensure type safety and catch errors during development rather than at runtime.

let city = "Delhi";
let mark = 95;
let isonline = true;

//typescript appne aap infer kargya ki city string hoga , marks number hoga , isonline boolean hoga. 
// this is called type inference in TypeScript, where the compiler automatically determines the type of a variable based on its initial value. This helps in maintaining type safety without explicitly declaring types for every variable.

// But when you should annotate and when should you let typescript infer?

// You should annotate types when:
// 1. The type is not clear from the initial value.
// 2. You want to enforce a specific type for better code clarity and maintainability.
// 3. You are working with complex data structures or APIs where the expected types are known.

// You can let TypeScript infer types when:

// 1. The type is obvious from the initial value (e.g., let count = 10;).
// 2. You want to reduce verbosity in your code and keep it clean.
// 3. The variable's type is not critical to the logic of your application, and you trust TypeScript's inference capabilities.

// In function paprameters specifying types is important for clarity and to avoid unexpected behavior. It helps in understanding what type of arguments the function expects, making the code more readable and maintainable. Additionally, it allows TypeScript to catch type-related errors at compile time, reducing the likelihood of runtime errors.

// In empty arrays , it's important to specify the type of elements the array will hold. This ensures that only values of the specified type can be added to the array, maintaining type safety and preventing potential runtime errors. For example, if you declare an empty array as `let numbers: number[] = [];`, TypeScript will enforce that only numbers can be pushed into this array.

function calculateAverage(marks: number[]): number{
    let total:number = 0;
    for ( const mark of marks){
        total = total + mark;
    }
    return total / marks.length;
}
console.log(calculateAverage([90, 80, 70, 60]));
// 75 
