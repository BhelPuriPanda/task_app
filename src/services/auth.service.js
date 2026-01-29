import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { randomUUID } from "crypto";
import * as userRepo from "../repositories/user.repo.js";
import { env } from "../config/env.js";

export const registerUser = async ({ email, password }) => {
  if (!email || !password) {
    throw new Error("Email and password required");
  }

  const existing = await userRepo.findUserByEmail(email);
  if (existing) {
    throw new Error("User already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  return await userRepo.createUser({
    id: randomUUID(),
    email,
    passwordHash
  });
};

export const loginUser = async ({ email, password }) => {
  const user = await userRepo.findUserByEmail(email);
  if (!user) throw new Error("Invalid credentials");

  const match = await bcrypt.compare(password, user.password_hash);
  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign(
    { userId: user.id },
    env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return { token };
};
