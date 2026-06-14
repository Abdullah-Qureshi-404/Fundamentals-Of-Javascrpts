// let weakmapdata = new WeakMap();

// let user = {nmae:"Abdullah"
// };

// weakmapdata.set(user, "Name of Abdullah");

// console.log(weakmapdata.get(user. name));

// function outer() {
//   let counter = 0; // 🎁 the toy box (starts at 0)

//   function inner() {
//     counter++; // 🧑‍🔧 robot adds 1
//     return counter; // and says the number
//   }

//   return inner; // you give the robot to the child
// }
// const count = outer(); // 📦 you gave the toy + robot to the kid

// console.log(count()); // 👉 1
// console.log(count()); // 👉 2
// console.log(count()); // 👉 3

// function outer() {
//   let counter = 0;
//   counter++;
//   return counter;
// }
// const count=outer();
// console.log(count); // 👉 1
// console.log(count); // 👉 1 again

// function createlogin(maxtries) {
//   let attempt = 0;

//   function trylogin(password) {
//     if (attempt >= maxtries) {
//       return "Failed";
//     }
//     attempt++;
//     if (password === "hello") {
//       return "login";
//     } else {
//       return "failed";
//     }
//   }
//   return trylogin();
// };
// const login = createLogin(2); // allow 2 tries

// console.log(login("123"));   // ❌ Wrong password. Attempt 1 of 2
// console.log(login("hello")); // ✅ Login successful!
// console.log(login("hello")); // ⛔ Too many attempts!


function outside(){
  let x=5;

  function inside(x){
    return x*5;
  }
  return inside;

}
  console.log(outside()(5));
// const result = outside();
