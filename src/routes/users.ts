import { Elysia, t } from "elysia";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";

export const usersRoute = new Elysia()
  .group("/users", (app) =>
    app
      // Get all users
      .get("/", async () => {
        const allUsers = await db.select().from(users);
        return { data: allUsers };
      })
      // Get user by ID
      .get("/:id", async ({ params }) => {
        const id = parseInt(params.id);
        const user = await db.select().from(users).where(eq(users.id, id)).limit(1);
        
        if (user.length === 0) {
          throw new Error("User not found");
        }
        
        return { data: user[0] };
      })
      // Create user
      .post(
        "/",
        async ({ body }) => {
          const [newUser] = await db.insert(users).values(body).$returningId();
          const created = await db.select().from(users).where(eq(users.id, newUser!.id)).limit(1);
          return { data: created[0] };
        },
        {
          body: t.Object({
            name: t.String(),
            email: t.String(),
            bio: t.Optional(t.String()),
          }),
        }
      )
      // Update user
      .put(
        "/:id",
        async ({ params, body }) => {
          const id = parseInt(params.id);
          await db.update(users).set(body).where(eq(users.id, id));
          const updated = await db.select().from(users).where(eq(users.id, id)).limit(1);
          return { data: updated[0] };
        },
        {
          body: t.Object({
            name: t.Optional(t.String()),
            email: t.Optional(t.String()),
            bio: t.Optional(t.String()),
          }),
        }
      )
      // Delete user
      .delete("/:id", async ({ params }) => {
        const id = parseInt(params.id);
        await db.delete(users).where(eq(users.id, id));
        return { message: "User deleted successfully" };
      })
  );
