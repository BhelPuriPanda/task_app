import { pool } from "../config/db.js";

/**
 * Create a new user in DB
 */
export const createUser = async ({ id, email, passwordHash }) => {
  const query = `
    INSERT INTO users (id, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, email, created_at
  `;

  const values = [id, email, passwordHash];
  const { rows } = await pool.query(query, values);

  return rows[0];
};

/**
 * Find a user by email
 */
export const findUserByEmail = async (email) => {
  const query = `
    SELECT id, email, password_hash
    FROM users
    WHERE email = $1
  `;

  const { rows } = await pool.query(query, [email]);
  return rows[0];
};

/**
 * Find user by ID (future use)
 */
export const findUserById = async (id) => {
  const query = `
    SELECT id, email, created_at
    FROM users
    WHERE id = $1
  `;

  const { rows } = await pool.query(query, [id]);
  return rows[0];
};
