import { Elysia } from "elysia";
import { healthRoute } from "./routes/health";
import { authRoute } from "./routes/auth";
import { usersRoute } from "./routes/users";

const app = new Elysia()
  .use(healthRoute)
  .use(authRoute)
  .use(usersRoute)
  .listen(3000);

console.log(`🦊 Server is running at http://localhost:${app.server?.port}`);
