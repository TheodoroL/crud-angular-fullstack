import express from "express";
import { env } from "./lib/schema/env.js";
import cors from "cors";
import { taskRouter } from "./http/router/task.route.js";

const app = express();

app.use(express.json());
app.use(cors({ origin: "*" }));
app.use("/tasks", taskRouter);

app.listen(env.PORT, () => {
  console.log("Server is running on port ", env.PORT);
});
