export { Task, TaskManager };

class Task {
  static nextId = 1;
  constructor(title, description) {
    this.id = Task.nextId++;
    this.title = title;
    this.description = description;
    this.date = new Date();
    this.completed = false;
  }
}

class TaskManager {
  constructor() {
    this.tasks = [];
  }

  addTask(title, description) {
    const task = new Task(title, description);
    this.tasks.push(task);
    console.log("Task Added");
  }
  DisplayTask() {
    console.log("These are the Task that have ben added");
    this.tasks.forEach((task) => {
      console.log(
        `${task.id} | ${task.title} | ${
          task.description
        } | ${task.date.toLocaleString()} | ${task.completed}`
      );
    });
  }
  filterTask(searchItem) {
    const result = this.tasks.filter((task) => task.title.includes(searchItem));
    console.log(result);
  }

  FindById(id) {
    const result = this.tasks.find((task) => task.id === id);
    if (result) {
        console.log(result);
      if (result.completed === true) {
        console.log("This task is completed.");
      } else {
        console.log("This task is in Progress.");
      }
    } else {
      console.log("Task not found.");
    }
  }

  markTaskStatus(id) {
    for (let i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].id === id) {
        this.tasks[i].completed = true;
        console.log("Task updated successfully.");
        return;
      }
    }
    console.log("Task not found.");
  }
  deleteTask(id) {
    for (let i = 0; i < this.tasks.length; i++) {
      if (this.tasks[i].id === id) {
        this.tasks.splice(i, 1);
        console.log("Task deleted successfully.");
        return;
      }
    }
    console.log("Task not found.");
  }
}
