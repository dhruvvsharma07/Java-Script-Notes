//Function parameters types and return type

function greet(name:string): string{
    return "Hello "+ name;
}
console.log(greet("Amardeep"));

function greet2(name:string, age:number): string{
    if (age !== undefined) {
        return "Hello "+ name + " you are " + age + " years old.";
    }
    return "Hello "+ name;
}
console.log(greet2("Amardeep", 21));

// Void Return type


function add(a:number, b:number): void {
    // return  a + b ( shows return in red lines )
    console.log(a+b)
}

// Optional Parameters 

// By default TS expects every required function argument to be provided 

function greet3(name: string, age: number): string{
    return name + "is" + age + " years old"
}
greet3("Sam",20) // VALID
// greet3("Sam"); // ERROR : age is missing 

// But sometimes you want to allow parameter to be omitted 

function greet4(name:string , age?: number): string{
    if (age!== undefined){
        return name + "is" + age + " years old "
    }

    return "Hello" + name ; 
}

console.log(greet4("Sam",20))
console.log(greet4("Sam"));

// But how does ? work

// This means that arguement is missing parameter value is undefined 
// Thats why we must check and add an if block to check 

// Remember optional parameter must come aafter required parameters in function signature 

// Default Parameter 
console.log("Default Parameter")

function greet5(name: string, greeting: string = "Hello"): string {
    return greeting + ", " + name;
}

console.log(greet5("Sam"));
console.log(greet5("Sam", "Welcome"));

