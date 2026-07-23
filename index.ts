import express, { type Request, type Response } from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

let todos: Todo[] = [];
let nextId = 1;

app.get("/todos", (req: Request, res: Response) => {
  res.status(200).json({
    message: "Todos retrieved successfully",
    data: todos,
  });
});

app.get("/todos/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      message: "Invalid todo ID",
    });
    return;
  }

  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    res.status(404).json({
      message: "Todo not found",
    });
    return;
  }

  res.status(200).json({
    message: "Todo retrieved successfully",
    data: todo,
  });
});

app.post("/todos", (req: Request, res: Response) => {
  const { title } = req.body;

  if (typeof title !== "string" || title.trim() === "") {
    res.status(400).json({
      message: "Title is required",
    });
    return;
  }

  const newTodo: Todo = {
    id: nextId++,
    title: title.trim(),
    completed: false,
  };

  todos.push(newTodo);

  res.status(201).json({
    message: "Todo created successfully",
    data: newTodo,
  });
});

app.put("/todos/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { title, completed } = req.body;

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      message: "Invalid todo ID",
    });
    return;
  }

  if (typeof title !== "string" || title.trim() === "") {
    res.status(400).json({
      message: "Title is required",
    });
    return;
  }

  if (typeof completed !== "boolean") {
    res.status(400).json({
      message: "Completed must be a boolean",
    });
    return;
  }

  const todoIndex = todos.findIndex((todo) => todo.id === id);

  if (todoIndex === -1) {
    res.status(404).json({
      message: "Todo not found",
    });
    return;
  }

  const updatedTodo: Todo = {
    id,
    title: title.trim(),
    completed,
  };

  todos[todoIndex] = updatedTodo;

  res.status(200).json({
    message: "Todo replaced successfully",
    data: updatedTodo,
  });
});

app.patch("/todos/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { title, completed } = req.body;

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      message: "Invalid todo ID",
    });
    return;
  }

  const todo = todos.find((todo) => todo.id === id);

  if (!todo) {
    res.status(404).json({
      message: "Todo not found",
    });
    return;
  }

  if (title === undefined && completed === undefined) {
    res.status(400).json({
      message: "Provide title or completed",
    });
    return;
  }

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      res.status(400).json({
        message: "Title must be a non-empty string",
      });
      return;
    }

    todo.title = title.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      res.status(400).json({
        message: "Completed must be a boolean",
      });
      return;
    }

    todo.completed = completed;
  }

  res.status(200).json({
    message: "Todo updated successfully",
    data: todo,
  });
});

app.delete("/todos/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      message: "Invalid todo ID",
    });
    return;
  }

  const todoIndex = todos.findIndex((todo) => todo.id === id);

  if (todoIndex === -1) {
    res.status(404).json({
      message: "Todo not found",
    });
    return;
  }

  todos.splice(todoIndex, 1);

  res.status(200).json({
    message: "Todo deleted successfully",
  });
});

app.use((req: Request, res: Response) => {
  res.status(404).json({
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});