import axios from "axios";

const getUserTodos = async () => {
  try {
    const [users, todos] = await Promise.all([
      axios.get("https://jsonplaceholder.typicode.com/users").then(res => res.data),
      axios.get("https://jsonplaceholder.typicode.com/todos").then(res => res.data)
    ]);

    const completedTodos = todos.filter(todo => todo.completed === true);
    const userTodos = users.map(user => {
      const userCompletedTodos = completedTodos.filter(todo => todo.userId === user.id);
      return {
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        todos: userCompletedTodos.map(todo => todo.title)
      };
    });

    console.log(userTodos);
  } catch (err) {
    console.error("Error:", err);
  } finally {
    console.log("Finished!");
  }
};

getUserTodos();