import { pool } from "../config/db.js";

export const createTask = async ({ id, userId, title }) => {
  const query = `
    INSERT INTO tasks (id, user_id, title)
    VALUES ($1, $2, $3)
    RETURNING id, title, status, created_at
  `;

  const { rows } = await pool.query(
    query,
    [id, userId, title]
  );

  return rows[0];
};

export const getTasksByUser = async (userId) => {
  const query = `
    SELECT id, title, status, created_at
    FROM tasks
    WHERE user_id = $1
    ORDER BY created_at DESC
  `;

  const { rows } = await pool.query(query, [userId]);
  return rows;
};

export const updateTask = async (taskId, userId, data) => {
  const query = `
    UPDATE tasks
    SET title = COALESCE($3, title),
        status = COALESCE($4, status)
    WHERE id = $1 AND user_id = $2
    RETURNING id, title, status, created_at
  `;

  const { rows } = await pool.query(query, [
    taskId,
    userId,
    data.title ?? null,
    data.status ?? null
  ]);

  return rows[0];
};

export const deleteTask = async (taskId, userId) => {
  const query = `
    DELETE FROM tasks
    WHERE id = $1 AND user_id = $2
    RETURNING id
  `;

  const { rows } = await pool.query(query, [taskId, userId]);
  return rows[0];
};
