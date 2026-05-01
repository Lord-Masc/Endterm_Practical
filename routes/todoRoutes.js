const express = require("express");
const route = express.Router();
const Toods = require("../controllers/todoController");

route.get("/", Toods.getTodos);
route.get("/:id", Toods.todo);
route.post("/", Toods.createTodo);
route.put("/:id", Toods.updateTodo);
route.delete("/:id", Toods.deleteTodo);

module.exports = route;
