// console.log("hello world")

// Variables
// let name = "hassan";
// const fatherName = "Nadeem";
// age = 22;
// let anotherName;

// name = "arif"; // allowed
// fatherName = "umer"; // not allowed
// age = 25; // allowed
// console.log("name: ", name);
// console.log("age: ", age);
// console.log("anotherName: ", anotherName);

// Data Types
// "use strict" // Treact all js code as newer version

// Number = 22
// String = ""
// Boolean = true/false
// BigInt = 999999999999999 // BigInt is a JavaScript data type for handling and storing big integer values.
// Null = Standalone value
// Undefined
// Symbol => unique

// console.log(typeof number)  // type Number
// console.log(typeof string)  // type String
// console.log(typeof boolean)  // type Boolean
// console.log(typeof null)  // type object
// console.log(typeof undefined)  // type undefined
// console.log(typeof BigInt)  // type function
// console.log(typeof Boolean)  // type function

// Conversion Operator
let score = 100;

let covertToString = String(score);
// console.log("covertToString: ", covertToString)
// console.log("covertToString: ",typeof covertToString)

///////////////////////////////////////////////////////////////////////////////////OPERATIONS/////////////////////////////////////////////////////////////////////////////////////////////////////////
let count = 10;

// count++;
// console.log(count)

//////////////////////////////////////////////////////////////////////////////////////////////Comparision Operator/////////////////////////////////////////////////////////////////////////////////////
// console.log(2 > 1); true
// console.log(2 >= 1); true
// console.log(2 < 1); true
// console.log(2 <= 1); false
// console.log(2 == 2); true
// console.log("Hassan" === "Hassan"); // true
// console.log("Hassan" !== 2); true

////////////////////////////////////////////////////////////////////////////////////////////Data Types//////////////////////////////////////////////////////////////////////////////////////////////////
// Interview Questions : JavaScript Dynamically Typed Language hai, Static Typing wali language nahi hai.
// Dynamic Typing ka matlab hai ke variable ki value aur data type program run hone ke waqt decide hoti hai. Aap ek hi variable mein different data types ki values rakh sakte ho.

// Static Typing	              Dynamic Typing
// Type pehle define hota hai	Type runtime par decide hota hai
// Example: Java, C#	        Example: JavaScript, Python
// Type change karne ke rules strict hote hain	Variable ko different type ki value assign kar sakte hain

// Yaad rakho: JavaScript dynamically typed hai, lekin iska matlab ye nahi ke JavaScript mein data types nahi hote. Data types hote hain, bas variable ko pehle se ek type ke saath lock nahi kiya jata.

// Primitive Data Types
// Non Primitive/Reference Data Types

const temperature = null; //type object
const isActive = undefined; // type undefined
const bigNumber = 3443443434343434343434343434343434343434; // type number
const Score = 50; // type number
const name = "hassan"; // type string
const isLogin = false; // type boolean
const id = Symbol("123"); // type Symbol
const anotherId = Symbol("123"); // type Symbol

// console.log(typeof temperature);
// console.log(id === anotherId); //false
// console.log("id: ", id);
// console.log("anotherId: ", anotherId);

// Primitive Types
// String
// Number
// Boolean
// null
// undefined
// Symbol (unique)
// BigInt (Store Big Number)

// Non Primitive/Reference Data Types
// Array // type Object
// Object type Object
// Function  // type Function

/////////////////////////////////////////////////////////////////////////////////////////////////////////Memory///////////////////////////////////////////////////////////////////////////
// STACK(Primitive) AND HEAP(Reference/NoN Primitive)

let userName = "hassan";
let anotherUserName = userName;

anotherUserName = "Arif";
userName = "Nadeem";

// console.log("userName: ", userName);
// console.log("anotherUserName: ", anotherUserName);

let userData = {
  name: "hassan",
  age: 22,
  dateOfBirth: "22-feb-2004",
};

let userData1 = userData;

userData1.name = "umer";
userData1.age = 23;
userData1.dateOfBirth = "23-feb-2004";

// console.log("userData: ", userData)
// console.log("userData1: ", userData1)

// Mutation vs Reassignment

// Important difference yaad rakho
// Operation	Meaning
// user2.name = "Ali"	Same object ki property change
// user2 = { name: "Ali" }	Variable ko new object assign

// Isko industry mein Mutation vs Reassignment kehte hain.

let user1 = {
  name: "Hassan",
  age: 25,
};

let user2 = user1;

user2 = {
  name: "Ali",
  age: 30,
};

// console.log(user1.name);
// console.log(user2.name);

let heroName = "hassan";
let url = "http://localhost:3000/hassan";
// console.log("url:",url.replace("hassan", "nadeem"));
// console.log("url:",url.includes("hassan"));
// console.log("url:",url.split("s"));
// console.log("heroName:",heroName.trim());
// console.log(heroName.charAt(1));
// console.log(heroName.indexOf("a"));

///////////////////////////////////////////////////////////////////////////////////////////////////////Learn js live strem/////////////////////////////////////////////////////////////////////////////
// console.warn("hello")
// console.count("hello")
// console.table("hello")

/////////////////////////////////////////////////////////////////////////////////////////////////////////Numbers////////////////////////////////////////////////////////////////////

const score1 = 5000000;
// console.log("score1: ",score1.toLocaleString("en-PK"));
// console.log("score1: ",score1.toFixed(2));
// console.log("score1: ",score1.toPrecision(2));
// console.log("score1: ",typeof score1.toString().length);

let balance = new Number(100);
// console.log("balance: ",typeof balance.toString().length);

/////////////////////////////////////////////////////////////////////////////////////////////////////Maths//////////////////////////////////////////////////////////////////////////////
// console.log(Math.round(100.00))
// console.log(Math.ceil(5.10))
// console.log(Math.floor(5.10))
// console.log(Math.min(5,10,20,30))
// console.log(Math.max(5.10,20,30))
// console.log(Math.random());
// console.log((Math.random() * 10) + 1);

const min = 20;
const max = 30;

// console.log(Math.floor(Math.random(max - min)) + min)
// console.log(min)

//////////////////////////////////////////////////////////////////////////////////////////////////////////////Date////////////////////////////////////////////////////////////////////////

const currentDate = new Date();
// console.log("currentDate: ", typeof currentDate)
// console.log("currentDate: ", currentDate.toString())
// console.log("currentDate: ", currentDate.toDateString())
// console.log("currentDate: ", currentDate.toLocaleString())
// console.log("currentDate: ", currentDate.toLocaleDateString())
// console.log("currentDate: ", currentDate.toDateString())
// console.log("currentDate: ", currentDate.toISOString())
// console.log("currentDate: ", currentDate.toJSON())
// console.log("currentDate: ", currentDate.toLocaleString())
// console.log("currentDate: ", currentDate.getDate())

let timeStamp = Date.now();
// console.log("timeStamp: ", Math.floor(timeStamp / 1000))

///////////////////////////////////////////////////////////////////////////////////////////////////////Array/////////////////////////////////////////////////////////////////////////////////
// let names = ["hassan", "nadeem", "arif"];

// console.log(names.includes("hassan")) // return the answer true and false
// console.log(names.indexOf("hassan")) // return the index value
// console.log(names.join()) convert to string and join the all values comma seperated

// let returnVal = names.push("umer"); // rerturn the lenght 4
// let returnVal = names.pop(); // rerturn the index last value // arif
// let returnVal = names.unshift("umer"); // rerturn the lenght 4
// let returnVal = names.shift(); rerturn the lenght first index value
// names.push();
// names.pop();
// names.unshift("umer");
// names.shift()
// console.log("returnVal: ", returnVal)

// const studentName = [["hassan", "umer"], ["arif", "rauf"]];
// console.log("studentName: ", studentName[0][0] + " " + studentName[1][1])
// console.log(
//   studentName[0][0] + " " + studentName[1][1]
// );

// const studentName = ["hassan"];
// studentName[1] = "nadeem"
// studentName[studentName.length] = "arif"
// console.log("studentName: ", studentName

// const fruits = ["apple", "mango", "banana", "stobri"];
// const spliceReturnVal = fruits.splice(2, 1, "hassan"); // return the deleted value in array
// console.log("spliceReturnVal : ", spliceReturnVal);
// console.log("fruits : ", fruits);

const fruits = ["apple", "mango", "banana", "stobri"];

const fruiteCopy = fruits.slice(1, 3); // retun the copy array value
// console.log("fruits: ", fruits)
// console.log("fruiteCopy: ", fruiteCopy);

const numbers = [1, 2, 3, [1, 2, 3], 4, 5, 6, [7, 8, 9]];
const userName1 = "hassan";
const score2 = 100;
const score3 = 100;
const score4 = 100;
// console.log(Array.isArray(userName1))
// console.log(Array.from(userName1))
// console.log(Array.from({name:"hassan"})) interesting Case
// console.log(Array.of(score2, score3, score4)) // convert to array
const real_another_array = numbers.flat(Infinity);
// console.log("real_another_array: ", real_another_array)

////////////////////////////////////////////////////////////////////////////////////////////////////////////////objects////////////////////////////////////////////////////////////////////

// Singleton and Object Literal

// Singleton ka matlab: Aisa design pattern jisme poore application mein sirf ek hi instance (ek hi object) banaya aur reuse kiya jata hai.

// Simple example: Socho ek office mein ek hi printer hai. Sab employees usi printer ko use karte hain. Ye Singleton ki tarah hai.

// Jab hum {} ki help se directly object banate hain, usay Object Literal kehte hain.

const mySym = Symbol(100);
const user = {
  [mySym]: "test",
  email: "test@yopmail.com",
};
user.name = "hassan";
user.name = "nadeem";
// Object.freeze(user);
user.email = "test1@yopmail.com";
// console.log("user: ", user);

user.userName = function () {
  console.log(`hello user ${this.name}`);
};

// console.log(user.userName())

// JavaScript mein agar same property multiple times aaye, toh last object ki value purani value ko overwrite kar deti hai.
let test1 = { name: "hassan", age: 23 };
let test2 = { name: "umer", age: 23 };
let test3 = { name: "arif", age: 18 };

// const newObj = Object.assign({}, obj1, obj2, obj3);
let newObj = { ...test1, ...test2, ...test3 };
// console.log("newObj: ", newObj);

let obj1 = { name: "Hassan", age: 23 };
let obj2 = { fatherName: "Nadeem", city: "Karachi" };

let result = { ...obj1, ...obj2 };

// console.log(result);

let User1 = {
  name: "Hassan",
};

let User2 = { ...user1 };
// console.log("Result User2: ", User2);

User2.name = "Ali";

// console.log("User1: ", User1.name);
// console.log("User2: ", User2.name);

const testUser = {
  name: "ali",
  age: 20,
  isLogedIn: false,
};

// console.log("testUser: ", Object.keys(testUser))
// console.log("testUser: ", Object.values(testUser))
// console.log("testUser: ", Object.hasOwnProperty("name"))

// for (let key in testUser) {
//   console.log(testUser[key])
// }

// de-structure
const studentResultReport = {
  studentName: "test",
  subject: ["english", "urdu", "math", "sindhi"],
  instrutor: "test",
};

// const { studentName, subject, instrutor } = studentResultReport;
const { studentName: teacher } = studentResultReport;
// console.log("teacher: ", teacher);

/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////Function/////////////////////////////////////////////////////////
function test() {
  console.log("hello function");
}
// test()

// function addToNumbers(number1, number2) {
//   if (typeof number1 === "number" && typeof number2 === "number") {
//     console.log(number1 + number2);
//   } else {
//     console.log("nothing else");
//   }
// }

// addToNumbers(5, "5");

// function addToNumbers (number1, number2) {
//   return number1 + number2
// }

// const funResult = addToNumbers(5, 5)
// console.log("funResult: ", funResult)

function users({ name = "hassan", age = 20 }) {
  return `user name: ${name} and  age: ${age}`;
}

const userDataResult = users({});
// console.log("userDataResult: ", userDataResult);

function addToCartItem(value1, value2, ...items) {
  items.unshift(value1, value2); // return the updated array length push and unshift
  return items; // return full array
}

const addToCartItemResult = addToCartItem(500, 1000, 5000, 20000, 50000);
// console.log("addToCartItemResult: ", addToCartItemResult);

///////////////////////////////////////////////////////////////////////////////////////////Scopes/////////////////////////////////////////////////////////////////////////////////////////////////////////////

if (true) {
  const username = "hassan";

  if (true) {
    const website = "https://nadeem-marbles.vercel.app";
    // console.log(website + " " + username);
  }

  // console.log("website: ", website);
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////This////////////////////////////////////////////////////////////////////////////////////

// function chai() {
//   const userName = "hassan";
//   console.log("this: ", this); // return object
//   console.log("this: ", this.userName); // return value undefined
// }

// chai();

// const chai = function chai() {
//   const userName = "hassan";
//   console.log("this: ", this); // return object
//   console.log("this: ", this.userName); // return value undefined
// }

// chai();

// const chai = () => { // arrow function
//   const userName = "hassan";
//   console.log("this: ", this); // return object
//   console.log("this: ", this.userName); // return value undefined
// };

// chai();
