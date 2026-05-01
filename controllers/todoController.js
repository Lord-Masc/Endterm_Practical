const Todo = require("../models/Todo");

exports.getTodos = (req, res) => {
  try {
    return res.status(200).json(Todo);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.todo = (req, res) => {
  try {
    const id = Number(req.params.id);
    const todo = Todo.find((t) => t.id === id);

    if (!todo) {
      return res.status(404).json({ message: "Student not found" });
    }

    return res.status(200).json(todo);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.createTodo = (req, res) => {
  try {
    const { id, name, course, age } = req.body;

    if (id === undefined || !name || !course || age === undefined) {
      return res.status(400).json({ message: "id, name, course, and age are required" });
    }

    const numericId = Number(id);
    const numericAge = Number(age);

    if (Number.isNaN(numericId) || Number.isNaN(numericAge)) {
      return res.status(400).json({ message: "id and age must be numbers" });
    }

    if (Todo.some((t) => t.id === numericId)) {
      return res.status(409).json({ message: "Student with this id already exists" });
    }

    const todo = {
      id: numericId,
      name,
      course,
      age: numericAge,
    };

    Todo.push(todo);

    return res.status(201).json(todo);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.updateTodo = (req, res) => {
  try {
    const id = Number(req.params.id);
    const todo = Todo.find((t) => t.id === id);

    if (!todo) {
      return res.status(404).json({ message: "Student not found" });
    }

    const { name, course, age } = req.body;

    if (name !== undefined) {
      todo.name = name;
    }

    if (course !== undefined) {
      todo.course = course;
    }

    if (age !== undefined) {
      const numericAge = Number(age);

      if (Number.isNaN(numericAge)) {
        return res.status(400).json({ message: "age must be a number" });
      }

      todo.age = numericAge;
    }

    return res.status(200).json(todo);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

exports.deleteTodo = (req, res) => {
  try {
    const id = Number(req.params.id);
    const index = Todo.findIndex((t) => t.id === id);

    if (index === -1) {
      return res.status(404).json({ message: "Student not found" });
    }

    const deletedTodo = Todo.splice(index, 1)[0];

    return res.status(200).json({
      message: "Student deleted successfully",
      data: deletedTodo,
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};
