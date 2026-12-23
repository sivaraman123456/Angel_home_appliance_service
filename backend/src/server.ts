import { connectDatabase } from "./config/db.js";
import { getEnv } from "./config/env.js";
import { createApp } from "./app.js";

async function start(): Promise<void> {
  const { port } = getEnv();
  await connectDatabase();

  const app = createApp();
  app.listen(port, () => {
    console.log(`Backend server listening on http://localhost:${port}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
