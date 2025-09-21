import express from "express";
import dotenv from "dotenv";
import urlRouter from './routes/url.routes.js'
import {authenticationMiddleware} from './middlewares/auth.middleware.js'
import userRouter from "./routes/user.routes.js";
dotenv.config();

const app = express();
  
app.get("/", (req, res) => {
  return res.status(200).json("hello world");
});
app.use(express.json());
app.use(authenticationMiddleware);

app.use("/url", urlRouter);
app.use("/user", userRouter);

const port = process.env.PORT || 8080;

app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
