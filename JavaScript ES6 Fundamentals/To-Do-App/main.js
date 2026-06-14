import { TaskManager } from "./Task.js";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const taskManager = new TaskManager();

function askQuestion(query) {
  return new Promise((resolve) => rl.question(query, resolve));
}

async function mainMenu() {
  console.log("|---------- Welcome to TO-DO-APP ----------|");

  while (true) {
    const choice = await askQuestion(`
Which functionality would you like to check?
  1. Add Task
  2. Delete Task
  3. Mark Task Completed
  4. Display Tasks
  5. Filter Tasks
  6. Find Task by ID
  7. Exit
Enter your choice (1-7): `);

    const x = choice.trim();

    if (x === "1") {
      const title = await askQuestion("Enter task title: ");
      const description = await askQuestion("Enter task description: ");
      taskManager.addTask(title, description);
    } else if (x === "2") {
      const delId = await askQuestion("Enter task ID to delete: ");
      taskManager.deleteTask(parseInt(delId));
    } else if (x === "3") {
      const markId = await askQuestion("Enter task ID to mark as completed: ");
      taskManager.markTaskStatus(parseInt(markId));
    } else if (x === "4") {
      taskManager.DisplayTask();
    } else if (x === "5") {
      const keyword = await askQuestion("Enter keyword to filter tasks: ");
      taskManager.filterTask(keyword);
    } else if (x === "6") {
      const findId = await askQuestion("Enter task ID to find: ");
      taskManager.FindById(parseInt(findId));
    } else if (x === "7") {
      console.log("Exiting TO-DO-APP. Goodbye!");
      rl.close();
      break;
    } else {
      console.log("Invalid input. Please enter a number between 1 and 7.");
    }
  }
}

mainMenu();
