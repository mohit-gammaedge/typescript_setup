// const username: string = "Mohit";
// const age: number = 25;

// let num:number=1212;
// console.log(num);

// // let country = 'India';
// // const name="Mohit Joshi"
// // console.log(country);
// // console.log(name);

// // let contact : number=7879189411

// // console.log(contact)

// // function greet(name: string): string {
// //   return `Hello, ${name}!`;
// // }
// function greet(name: string,age:number): any {
//   return `Hello, ${name}!, you are ${age} year old.`;
// }

// console.log(greet(username,age));

// // greet(123); // ❌ Error: Argument of type 'number' is not assignable to parameter of type 'string'


// const str: string = "GeeksforGeeks";
// const num: number = 6;
// const arr: (string | number)[] = ["GFG", "TypeScript", 500, 20];

// console.log(typeof str);
// console.log(typeof num);
// console.log(arr);

// type alias
// type User = {
//   id: number;
//   name: string;
//   email?: string; // optional
// };

// // interface
// interface IUser {
//   id: number;
//   name: string;
//   email?: string;
// }

// const u1: User = { id: 1, name: "Mohit" };
// const u2: IUser = { id: 2, name: "Rahul" };

// console.log(u1);
// console.log(u2);

// interface Animal {
//   name: string;
// }

// interface Dog extends Animal {
//   breed: string;
// }

// const d: Dog = { name: "Tommy", breed: "Labrador" };
// console.log(d);

// interface person{
//     name:string
// }
// interface person{
//     address:string
// }

// const user={name:"mohit",address:"jupitar hospital indore"}

// console.log(user);

// type hospital={
//     id: 112
// }
// type hospital={
//     name:'mohit'
// }

// Primitives
// type ID = string | number;

// // Union
// type Status = "pending" | "success" | "error";

// // Tuple
// type Point = [number, number];

// // Function type
// type Add = (a: number, b: number) => number;

// // Utility / mapped / conditional types
// type ReadonlyUser = Readonly<User>;
// type Keys = keyof User;
// type IsString<T> = T extends string ? true : false;

function displayResult<T>(items: T[]): T[] {
    return [...items];
}

const numbersArray = displayResult([50, 60, 80, 90]);
const stringArray = displayResult(["Hello World", "GeeksforGeeks"]);
const multiArray = displayResult(["Hello World", 10,20,"hello"]);


numbersArray.push(100);
stringArray.push("Apple");

console.log(numbersArray);
console.log(stringArray);
console.log(multiArray);
