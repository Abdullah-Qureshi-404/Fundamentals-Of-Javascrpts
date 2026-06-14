console.log("hello World");

//let variable
function testing_let() {
  if (true) {
    let x = 10;
    //x is accessible within the brackets and not outside the brackets
    console.log(x);
  }
  //console.log(x);
}
testing_let();

//var variable
function testing_var() {
  if (true) {
    var y = 20;
    //y is accessible in both within the brackets and outside the brackets
    console.log(y);
  }
  console.log(y);
}
testing_var();

//const variable
function testing_const() {
  if (true) {
    const z = 30;
    //z is accessible within the brackets and not outside the brackets
    console.log(z);
  }
  //  console.log(z);
}
testing_const();

//                   |--------------Assignnment2------------|

// simple function
function greet_simple(name) {
  console.log("Hello, " + name);
}

// arrow function
const greet_arrow = (name) => {
  console.log("hello " + name);
};

greet_simple("Abdullah");
greet_arrow("Abdullah");

const person = {
  name: "Abdulah",
  age: 25,
  greet: function () {
    console.log("Greeting will happen in 2 seconds...");

    setTimeout(() => {
      console.log(
        `Hello, my name is ${this.name} and I am ${this.age} years old.`
      );
    }, 2000);
  },
};

person.greet();

// map , reduce and find

const student = [
  { name: "Ali", marks: 74 },
  { name: "Abdullah", marks: 100 },
  { name: "Shuja", marks: 50 },
  { name: "adil", marks: 80 },
];

//using map
const percentage = student.map((student) => ({
  ...student,
  percentage: (student.marks / 150) * 100,
}));
console.log(percentage);

//using filter
const passedstudent = percentage
  .filter((student) => student.percentage >= 50)
  .map((student) => ({ name: student.name, percentage: student.percentage }));
console.log(passedstudent);

const reduceStu = passedstudent.reduce((accumator, s) => {
  return accumator + s.percentage;
}, 0);
console.log(reduceStu);

// |---------------------Asignmnet3-----------------|
//multl lin string

const multuLineString = `this is string 
that i am practising to check
in this you don't have to givve line break 
as the way you write it will written as it is.`;
console.log(multuLineString);

//html template

const title = "Abdullah";
const message = "Hey this is a msg from Abdullah whhile testing";

const htmlSnippet = `<div class="welcome">
    <h1>${title}</h1>
    <p>${message}</p>
  </div>`;

console.log(htmlSnippet);

// assignment 4
// destructing

//without destructing
const colors = ["red", "green", "blue"];
const firstColor = colors[0];
const secondColor = colors[1];

console.log(firstColor);
console.log(secondColor);
//object
const user = { name: "Abdullah", age: 25 };
const username = user.name;
const userage = user.age;
console.log(username);
console.log(userage);
//with destructing

const [first, second] = ["red", "green", "blue"];
console.log(first);
//object
const { name, age } = { name: "Abdullah", age: 25 };
console.log(name);

//assignment5
//function with default parameters

function test(name = "guest") {
  console.log(`hello ,${name}`);
}
test();
test("Abdullah");

//rest parameters to sum any number of arguments
function sumAll(...numbers) {
  return numbers.reduce((total, num) => total + num, 0);
}
console.log(sumAll(1, 2, 3));
console.log(sumAll(5, 10, 15, 20));

//spread syntax to clone an array and an object

const originalArray = [1, 2, 3];
const clonedarray = [...originalArray];

console.log(clonedarray);
const obj1 = { a: 1 };
const obj2 = { a: 2, b: 3 };
const result = { ...obj1, ...obj2 };

console.log(result);

//assignmnrt6
//an object using shorthand property names

//simple version
const name1 = "Abdullah";
const age1 = 25;

const person1 = { name: name1, age: age1 };
console.log(person1);
//shorthand version
const name2 = "Abdullah";
const age2 = 30;

const person2 = {
  name2,
  age2,
};

console.log(person2);

//Defining a method without the function keyword
const testing = {
  test: function () {
    console.log("testing");
  },
};
testing.test();

const testing2 = {
  test() {
    console.log("Second Testing");
  },
};
testing2.test();

//computed property name in an object
const key = "score";
const value = 100;
const result1 = {
  [key]: value,
};
console.log(result1);

//promises

function waitTwoSecond() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Resolved after 2 seconds");
    }, 2000);
  });
}
waitTwoSecond()
  .then((result) => console.log(result))
  .catch((error) => console.log("catch: ", error));
//doing same task with async and await

async function runSync() {
  try {
    const result = await waitTwoSecond();
    console.log("Async/wait: ", result);
  } catch (error) {
    console.log("error: ", error);
  }
}
runSync();

async function fetchUserData() {
  try {
    const responce = await fetch(
      "https://www.youtube.com/"
    );
    const data = await responce.json();
    console.log("User Data: ", data);
  } catch (error) {
    console.log("Fetch error:",error);
  }
}

fetchUserData();

console.log("___dirname: ", __dirname);
console.log("___filename: ", __filename);
console.log("___process.cwd(): ", process.cwd());
console.log("process.env.NODE_ENV: " , process.env.NODE_ENV);
console.log("process.env.PORT: " , process.env.PORT);
// console.log("All env variable: ", process.env);