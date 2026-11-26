// function

// function FnName(text) {
//   console.log("Hello " + text);
// }

// FnName("Abdullah");
// FnName("Misbah");

// function FnName({ fName, lName }) {
//   let fullName = fName + " " + lName;
//   //   console.log(fullName);
//   return {
//     test: "this is test",
//     ami: "abdullah al misbah",
//   };

//   let { name, age } = props;

//   let name = props.name;
//   let age = props.age;

//   console.log("name:", name);
//   console.log("age:", age);
//   console.log("institute:", calculate().institute);
// }

// let output = FnName({
//   fName: "abdullah",
//   lName: "misbah",
// });

// console.log(output);

// FnName({
//   name: "Abdullah al misbah",
//   age: 23,
//   calculate: () => ({ institute: "Ahmad's education" }),
// });

/* <FnName name="Abdullah al misbah" age={23} calculate={()=> {}} />; */

// const test = function (){

// }

//  const newFn = () => {

//  }

// function FnName() {
//   return {
//     html: "<h1>Abdullah Al Misbah</h1>",
//   };
// }

// let output = FnName();

// document.body.innerHTML = FnName().html;

// variable function

// let FnName = function () {
//   return;
// };

// callback function

// let FnName = () => {
//   return {
//  one: "hello"
// };
// };

// callback function er short version {} sada

// let test = () => ({
//   one: "this is object",
// });
// console.log(test().one);

// traditional function

// function FnName() {
//   return;
// }

// Array function

// practice-class-3

let users = [
  {
    id: 1,
    name: "Jane Doe",
    phone: "+1-555-0198",
    email: "jane.doe@example.com",
    address: "742 Evergreen Terrace, Springfield, OR",
    age: 20,
  },
  {
    id: 2,
    name: "Abdullah Al Misbah",
    phone: "+1-555-4321",
    email: "alex.smith@example.com",
    address: "1040 Whipple Ave, Redwood City, CA",
    age: 34,
  },
  {
    id: 3,
    name: "Maria Garcia",
    phone: "+1-555-8765",
    email: "maria.garcia@example.com",
    address: "350 5th Ave, New York, NY",
    age: 42,
  },
  {
    id: 4,
    name: "Chen Wei",
    phone: "+1-555-2468",
    email: "chen.wei@example.com",
    address: "100 Market St, San Francisco, CA",
    age: 15,
  },
  {
    id: 5,
    name: "Aisha Johnson",
    phone: "+1-555-1357",
    email: "aisha.j@example.com",
    address: "730 Peachtree St NE, Atlanta, GA",
    age: 31,
  },
];

// for(let i = 1; i < users.length; i++){
//
//}

// let output = users.map((item, index) => {

// if (item.age > 20) {
//   return {
//     ...item,
//     name: "abdullah al misbah",
//   };
// }
// return {
//   ...item,
//   name: "ahsanullah",
// };

// ami shudu address sada baki sai tahole ata
// const { address, ...rest } = item;
// return rest;
// const { id, name } = item; necertar shortcurt
// return { id, name };
//  { amar ja lagbe ta sada baki gulu bad dewa
//   id: item.id,
//   name: item.name,
//   address: item.address,
//   phone: item.phone,
// };
//{ item add korte ata bebohar kora hoy
//   ...item,
//   name: "abdullah al misbah",
//   phone: 01607578220,
//   address: "cox's bazar",
// };
// });

// console.log(output);

// function sum(...numbers) {
//   console.log(numbers);
// }
// sum(10, 20, 30);

// const person = {
//   name: "abdullah",
// };

// function showName() {
//   console.log(this.name);
// }

// const newFunction = showName.bind(person);

// newFunction();

// let output = users.map((item, index) => {
//   return {
//     ...item,
//     name: "abdullah al misbah",
//     institute: "International islamic university chittagong bangladesh ",
//   };
// });

// console.log(output);

// let output = users.map((item, index) => {
//   const { address, ...rest } = item;
//   return rest;
// });
// console.log(output);

// let output = users.map((item, index) => {
//   const { name, age } = item;
//   return { name, age };
// });

// console.log(output);

// let output = users.map((item, index) => {
//   if (item.age >= 20) {
//     return {
//       ...item,
//       name: "abdullah al misbah",
//     };
//   }
//   return { name: "ahsanullah" };
// });

// console.log(output);

// let output = users.filter((item, index) => {
//   return item.age >= 20;
// });

// let output = users.filter((item, index) => item.age >= 20);
// let output = users.filter((item, index) => item.name == "Abdullah Al Misbah");

// let output = users.find((item, index) => {
//   return item.age > 20;
// });

// let output = users.some((item, index) => {
//   return item.age > 20;
// });

// console.log(output);

// let output = users.reduce((total, item) => {
//   return total + item.age;
// }, 0);

// console.log(output);

// event practice

// let parent = document.getElementById("Parent");
// let child = document.getElementById("Child");

// parent.addEventListener("click", (event) => {
//   console.log("ami parent");
// });

// child.addEventListener("click", (event) => {
//   event.stopPropagation();
//   console.log("ami child");
// });

// async function test() {
//   try {
//     let data = await fetch("http::/mywebsite.com");
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// }

// async function getData() {
//   try {
//     const response = await fetch("http://mywebsite.com");
//     if (!response.ok) {
//       throw new Error("Failed to fetch rser");
//     }
//     const user = await response.json();
//     console.log(user);
//   } catch (error) {
//     console.log("Error:", error.massage);
//   }
// }

// getData();

// class-2   function

// const test = function(){

// }

// const newFn = ()=> {

// }

// function FnName({ name, institute, calculate }) {
//   console.log(name);
//   console.log(institute);
//   console.log(calculate().age);
// }

// FnName({
//   name: "abdullah al misbah",
//   institute: "international islamic university chittagong",
//   calculate: () => ({
//     age: 23,
//   }),
// });

function FnName({ name, institute, calculate }) {
  console.log(name);
  console.log(institute);
  console.log(calculate().age);
}

FnName({
  name: "abdullah al misbah",
  institute: "international islamic university chittagong",
  calculate: () => ({ age: 26 }),
});
