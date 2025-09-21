import {randomBytes, createHmac} from "crypto";

export function hashPasswordWithSalt(password, userSalt = undefined) {
  const salt = userSalt ?? randomBytes(16).toString("hex");

  console.log(salt, "saltt");
  const hashedPassword = createHmac("sha256", salt)
    .update(password)
    .digest("hex");

  return {salt, hashedPassword};
}
