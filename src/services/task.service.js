import { randomUUID } from "crypto";
import * as taskRepo from "../repositories/task.repo.js";

export const createTask = async (userId, { title }) => {
  if (!title) throw new Error("Title required");

  return taskRepo.createTask({
    id: randomUUID(),
    userId,
    title
  });
};

export const listTasks = async (userId) => {
  return taskRepo.getTasksByUser(userId);
};

export const updateTask = async (userId, taskId, data) => {
  const task = await taskRepo.updateTask(taskId, userId, data);
  if (!task) throw new Error("Task not found");
  return task;
};

export const deleteTask = async (userId, taskId) => {
  const deleted = await taskRepo.deleteTask(taskId, userId);
  if (!deleted) throw new Error("Task not found");
  return deleted;
};
