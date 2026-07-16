import express, { type Request, type Response } from "express";
import cors from "cors";
import { errorMiddleware } from "./middlewares/error.middlewares.js";
import { notFoundMiddleware } from "./middlewares/not-found.middleware.js";
import userRouter from "./routes/user.router.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_req: Request, res: Response) => {
  res.json({
    success: true,
    message: "Express + TypeScript ishlayapti",
  });
});

app.get("/health", (_req: Request, res: Response) => {
  res.status(200).json({ success: true, message: "OK" });
});

app.use("/api/users", userRouter);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
