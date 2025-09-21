import express from "express";
import {
  loginPostRequestBodySchema,
  shortnUrlRequestBodySchema,
  signupPostRequestBodySchema,
} from "../validation/request.validation.js";
import {hashPasswordWithSalt} from "../utils/hash.js";
import jwt from "jsonwebtoken";
import {createUser, getUserbyEmail} from "../services/user.services.js";
import dotenv from "dotenv";
import {createUserToken} from "../utils/token.js";
import db from "../db/index.js";
dotenv.config();
const router = express.Router();

router.post("/signup", async (req, res) => {
  const validationResult = await signupPostRequestBodySchema.safeParseAsync(
    req.body
  );

  if (validationResult.error) {
    return res.status(401).json({
      error: validationResult.error.format(),
    });
  }

  const {firstname, lastname, email, password} = validationResult.data;

  if (!firstname || !lastname || !email || !password) {
    return res.status(400).json({
      error: "please fill in all details.",
    });
  }

  const existingUser = await getUserbyEmail(email);
  if (existingUser)
    return res
      .status(400)
      .json({error: `User with email ${email} already exists.`});

  const {salt, hashedPassword} = hashPasswordWithSalt(password);

  const user = await createUser({
    email,
    salt,
    firstname,
    lastname,
    hashedPassword,
  });

  return res.status(201).json({data: {userId: user.id}});
});

router.post("/login", async (req, res) => {
  const validateResult = await loginPostRequestBodySchema.safeParseAsync(
    req.body
  );
  if (validateResult.error) {
    return res.status(481).json({
      error: validateResult.error,
    });
  }

  const {email, password} = validateResult.data;

  if (!email || !password) {
    return res.status(400).json({
      error: "Please give in all the details.",
    });
  }

  const existingUesr = await getUserbyEmail(email);

  if (!existingUesr) {
    return res.status(400).json({
      error: "The user does not exists please create onoe.",
    });
  }
  const {salt, hashedPassword} = await hashPasswordWithSalt(
    password,
    existingUesr.salt
  );

  if (hashedPassword !== existingUesr.password) {
    return res.status(401).json({
      error: "The passwords do not match please try again.",
    });
  }

  const token = createUserToken(existingUesr.id);

  return res.json(token);
});

export default router;
