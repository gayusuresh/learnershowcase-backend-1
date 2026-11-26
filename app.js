import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import { errorHandler, notFound } from "./middleware/common.js";

const app = express();
app.use(cors(), express.json());
app.get("/", (_req, res) => res.send("Learner Showcase API is running"));
app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);
export default app;
