import { Router as createRouter } from "express";
import { getAllTask, createTask, getTaskById, deleteTask, updateTask, toggleTask } from "@/http/controller/task.controller.js";
import { zodValidatorMiddleware } from "@/http/middleware/zod-validator.js";
import { createTaskSchema, idParamSchema } from "@/lib/schema/tasks.js";

export const taskRouter = createRouter();

taskRouter.get("/", getAllTask);
taskRouter.post("/", zodValidatorMiddleware(createTaskSchema, "body"), createTask);
taskRouter.get("/:id", zodValidatorMiddleware(idParamSchema, "params"), getTaskById);
taskRouter.put(
  "/:id",
  zodValidatorMiddleware(idParamSchema, "params"),
  zodValidatorMiddleware(createTaskSchema, "body"),
  updateTask,
);
taskRouter.delete("/:id", zodValidatorMiddleware(idParamSchema, "params"), deleteTask);
taskRouter.patch("/:id", zodValidatorMiddleware(idParamSchema, "params"), toggleTask);
