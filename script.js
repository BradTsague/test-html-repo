const todos = [];

let todo = prompt("What would you like to do?").toLowerCase();

while (todo !== "quit" && todo !== "q") {

  if (todo === "new") {
    const newTodo = prompt("Ok, what is the new todo?");
    todos.push(newTodo);
    console.log(`${newTodo} added to the list`);

  } else if (todo === "list") {
    console.log("**********");
    for (let i = 0; i < todos.length; i++) {
      console.log(`${i}: ${todos[i]}`);
    }
    console.log("**********");

  } else if (todo === "delete") {
    const index = parseInt(prompt("ok,enter an index to delete:"));
    if (!isNaN(index) && index >= 0 && index < todos.length) {
      const deleted = todos.splice(index, 1);
        console.log(`Deleted todo: ${deleted[0]}`);
    } 
    }else 
        {
    console.log("Unknown command");
  }

  todo = prompt("What would you like to do?").toLowerCase();
}

console.log("You quit the app");

