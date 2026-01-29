import * as taskService from "../services/task.service.js";

export const createTask = async (req, res, next) => {
  try {
    const task = await taskService.createTask(
      req.user.id,
      req.body
    );

    res.status(201).json({
      success: true,
      data: task
    });

  } catch (err) {
    next(err);
  }
};


export const listTasks = async (req, res, next) => {
  try {
    const tasks = await taskService.listTasks(req.user.id);

    res.json({
      success: true,
      data: tasks
    });

  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req, res, next) => {
  try {
    const task = await taskService.updateTask(
      req.user.id,
      req.params.id,
      req.body
    );

    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req, res, next) => {
  try {
    await taskService.deleteTask(
      req.user.id,
      req.params.id
    );

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};
