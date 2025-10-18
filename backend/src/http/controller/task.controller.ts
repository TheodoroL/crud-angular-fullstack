import type { Request as ExpressRequest, Response as ExpressResponse } from "express";
import { prisma } from "@/lib/database/prisma.js";
import HttpStatusCode from "@/http/httpStatusCode.js";
import type { CreateTaskInput, IdParamInput } from "@/lib/schema/tasks.js";

export async function getAllTask (_req: ExpressRequest, res: ExpressResponse) {
  try {
    const tasks = await prisma.task.findMany();

    return res.status(HttpStatusCode.OK).json(tasks);
  } catch {
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).
      json({ message: "Internal server error" });
  }
}

export async function createTask (
  req: ExpressRequest<Record<string, never>, unknown, CreateTaskInput>,
  res: ExpressResponse,
) {
  const { title, description } = req.body;

  try {
    const task = await prisma.task.create({
      data: {
        title,
        description,
        isCompleted: false,
      },
    });

    return res.status(HttpStatusCode.CREATED).json(task);
  } catch {
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).
      json({ message: "Internal server error" });
  }
}

export async function getTaskById (
  req: ExpressRequest<IdParamInput, unknown, unknown>,
  res: ExpressResponse,
) {
  const { id } = req.params;

  try {
    const task = await prisma.task.findUnique({ where: { id } });

    return res.status(HttpStatusCode.OK).json(task);
  } catch {
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).
      json({ message: "Internal server error" });
  }
}

export async function deleteTask (
  req: ExpressRequest<IdParamInput, unknown, unknown>,
  res: ExpressResponse,
) {
  const { id } = req.params;

  try {
    await prisma.task.delete({ where: { id } });

    return res.status(HttpStatusCode.NO_CONTENT).send();
  } catch {
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).
      json({ message: "Internal server error" });
  }
}

export async function updateTask (
  req: ExpressRequest<IdParamInput, unknown, CreateTaskInput>,
  res: ExpressResponse,
) {
  const { id } = req.params;
  const { title, description } = req.body;

  try {
    const task = await prisma.task.update({
      where: { id },
      data: {
        title,
        description,
      },
    });

    return res.status(HttpStatusCode.OK).json(task);
  } catch {
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).
      json({ message: "Internal server error" });
  }
}

export async function toggleTask (
  req: ExpressRequest<IdParamInput, unknown, unknown>,
  res: ExpressResponse,
) {
  const { id } = req.params;

  try {
    const task = await prisma.task.findUnique({ where: { id } });

    if (!task) {
      return res.status(HttpStatusCode.NOT_FOUND).json({ message: "Task not found" });
    }
    const updatedTask = await prisma.task.update({
      where: { id },
      data: { isCompleted: !task.isCompleted },
    });

    return res.status(HttpStatusCode.OK).json(updatedTask);
  } catch {
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).
      json({ message: "Internal server error" });
  }
}
