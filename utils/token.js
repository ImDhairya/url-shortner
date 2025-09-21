import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
dotenv.config()
const jwtSecret = process.env.JWT_SECRET;
import {userTokenSchema} from "../validation/token.validation.js";
export function createUserToken(userId) {
  const validationResult = userTokenSchema.safeParse({userId});

  if (validationResult.error) {
    throw new Error("The validati'uon for user token failed.");
  }
  const payload = validationResult.data;
  const token = jwt.sign(payload, jwtSecret);

  return token;
}

export function validateUserToken(token) {
  try {
    const payload = jwt.verify(token, jwtSecret);
    return payload;
  } catch (error) {
    return null;
  }
}
