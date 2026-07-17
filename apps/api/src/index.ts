import { createApp } from "./app.ts";
import { env } from "./env.ts";
import { logger } from "./logger.ts";

const app = createApp();

app.listen(env.PORT, () => {
  logger.info({ port: env.PORT, env: env.NODE_ENV }, "api listening");
});
