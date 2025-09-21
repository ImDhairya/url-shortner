import {eq} from "drizzle-orm";
import db from "../db/index.js";
// import {usersTable} from "../models/user.model.js";

import {usersTable} from "../models/index.js";

export async function getUserbyEmail(email) {
  const [existingUser] = await db
    .select({
      id: usersTable.id,
      firstname: usersTable.firstname,
      lastname: usersTable.lastname,
      email: usersTable.email,
      salt: usersTable.salt,
      password: usersTable.password,
    })
    .from(usersTable)
    .where(eq(usersTable.email, email));

  return existingUser;
}

export async function createUser(data) {
  const {email, salt, firstname, lastname, hashedPassword} = data;

  if (!email) {
    throw new Error("The email is a required field ");
  }

  if (!firstname) {
    throw new Error("The first name is a required field ");
  }

  if (!lastname) {
    throw new Error("The last name is a required field ");
  }

  if (!hashedPassword) {
    throw new Error("The password is a required field ");
  }

  const [user] = await db
    .insert(usersTable)
    .values({
      email,
      firstname,
      lastname,
      salt,
      password: hashedPassword,
    })
    .returning({id: usersTable.id});

  return user;
}
