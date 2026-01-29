import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export const authMiddleware = (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        error: { message: "Missing token" }
      });
    }

    const token = header.split(" ")[1];

    const payload = jwt.verify(token, env.JWT_SECRET);

    req.user = {
      id: payload.userId
    };

    next();

  } catch (err) {
    return res.status(401).json({
      success: false,
      error: { message: "Invalid token" }
    });
  }
};
