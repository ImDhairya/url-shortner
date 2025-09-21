import {validateUserToken} from '../utils/token.js'
export async function authenticationMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    console.log("Not there")
    return next();
  }
    console.log("whyyyyy there");

  if (!authHeader.startsWith("Bearer")) {
    return res.status(401).json({
      message: "the auth header should start with Bearer string ",
    });
  }

  const authData = authHeader.split(" ")[1];
  const decodedDataId = validateUserToken(authData);


  // const extractedUser = await db
  //   .select({
  //     id: usersTable.id,
  //     firstname: usersTable.firstname,
  //     lastname: usersTable.lastname,
  //     email: usersTable.email,
  //   })
  //   .from(usersTable)
  //   .where({
  //     id: decodedDataId,
  //   });
  req.user = decodedDataId ;
  next()
}
