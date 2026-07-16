import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.PORT, () => {
  console.log(`Server http://localhost:${env.PORT} da ishlayapti (${env.NODE_ENV})`);
});

const shutdown = (signal: string): void => {
  console.log(`${signal} qabul qilindi. Server yopilmoqda...`);
  server.close(() => process.exit(0));
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
