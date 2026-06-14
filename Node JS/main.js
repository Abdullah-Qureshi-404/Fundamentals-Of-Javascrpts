// import * as math from './mathUtils.js';
// //const maths = require('./mathUtils.js');

// console.log(math.add(5,6));
// console.log(math.subtrct(9,3));
// // console.log(maths.divide(10,5));
// // console.log(maths.multiply(5,3));

import { promises as fs } from "fs";
import promptSync from "prompt-sync";
import os from "os";
import { join } from "path";
import { json } from "stream/consumers";

const prompt = promptSync();

// async function run() {
//   try {
//     const input = prompt("What do you want me to enter in the file? ");

//     await fs.appendFile("myfile.txt", input + os.EOL);
//     console.log("Text Added successfully!");

//     const content = await fs.readFile("myfile.txt", "utf-8");
//     console.log("\nCurrent file contents:\n");
//     console.log(content);
//   } catch (err) {
//     console.error("Error:", err.message);
//   }
// }

// run();

// async function updateFile(wordToUpdate, update) {
//   const filepath = "myfile.txt";
//   try {
//     let content = await fs.readFile(filepath ,"utf-8");

//     content = content.replace(wordToUpdate, update);
//     await fs.writeFile(filepath, content, "utf-8");
//     console.log("File Updated Successfully");
//   } catch (err) {
//     console.log("Error: ", err);
//   }
// }
// updateFile("Vaival" ,"" );
// async function deleteFile() {
//   const filePath = "myfile.txt";

//   try {
//     await fs.unlink(filePath);
//     console.log("File deleted.");
//   } catch (err) {
//     console.error("Error deleting file:", err.message);
//   }
// }

// deleteFile();

// async function DeleteFromFile(word) {
//   try {
//     const filePath = "myfile.txt";
//     let content = await fs.readFile(filePath, "utf-8");

//     const lines = content.split("\n");
//     const updatedLines = lines.filter((line) => !line.includes(word)).join("\n");

//     await fs.writeFile(filePath, updatedLines, "utf-8");
//     console.log(`Removed all lines containing "${word}"`);
//   } catch (err) {
//     console.error("Error:", err.message);
//   }
// }

// DeleteFromFile("Galaxy");

// async function updateJson(name) {
//     const filePath = "data.json";
//   try {
//    const data = await fs.readFile(filePath,"utf-8");
//    const obj =JSON.parse(data);
//    obj.name=name;

//    await fs.writeFile(filePath, JSON.stringify(obj , null ,2),"utf-8");

//  console.log("File updated using async/await.");
//   } catch (err) {
//     console.error("Error:", err.message);
//   }
// }

// updateJson("ali");

// function hello(name, hel) {
//   console.log("Hello " + name);
//   hel();//callback function
// }
// function hel() {
//   console.log("GoodBye!");
// }
// hello("Abdullah", hel);

// import http from "http";
// const PORT = 3000;

// const server = http.createServer((req, res) => {
//   const url = req.url;
//   if (url== "/") {
//     res.writeHead(200, { "Content-Type": "text/html" });
//     res.end(`
//     <html>
//       <head>
//         <title>HTTP Practice</title>
//       </head>
//       <body>
//         <h1>Welcome to My server</h1>
//         <p>this is my homepage served by node.js</p>
//       </body>
//     </html>`);
//   } else if (url == "/api") {
//     const data = {
//       message: "Hello from the API",
//       platfrom: os.platform(),
//       time: new Date().toISOString(),
//       uptime:os.uptime(),
//       free:os.freemem()

//     };
//     res.writeHead(200, { "Content-Type": "application/json" });
//     res.write(JSON.stringify(data));
//     res.end();
//   } else {
//     res.writeHead(404, { "Content-Type": "text/plain" });
//     res.end("404 Not Found");
//   }
// });
// server.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}`);
// });


console.log(os.cpus().length);