import { Elysia, t } from "elysia";
import { auth } from "../auth";

/**
 * Better Auth plugin for Elysia
 * Mounts Better Auth handler and provides authentication
 */
export const betterAuthPlugin = new Elysia({ name: "better-auth" })
  .mount("/api/auth", auth.handler);

/**
 * Auth routes for registration and login with password
 */
export const authRoute = new Elysia()
  .use(betterAuthPlugin)
  .group("/api/auth", (app) =>
    app
      // Sign up with email, password, and name
      .post(
        "/register",
        async ({ body, set }) => {
          try {
            const { email, password, name } = body;

            // Create user with Better Auth (handles password hashing automatically)
            const user = await auth.api.signUpEmail({
              body: {
                email,
                password,
                name,
              },
            });

            set.status = 201;
            return {
              success: true,
              message: "User registered successfully",
              data: {
                user: {
                  id: user.user.id,
                  email: user.user.email,
                  name: user.user.name,
                },
              },
            };
          } catch (error) {
            set.status = 400;
            return {
              success: false,
              error: (error as Error).message,
            };
          }
        },
        {
          body: t.Object({
            email: t.String({
              format: "email",
              error: "Invalid email format",
            }),
            password: t.String({
              minLength: 8,
              error: "Password must be at least 8 characters",
            }),
            name: t.String({
              minLength: 2,
              maxLength: 255,
              error: "Name must be between 2 and 255 characters",
            }),
          }),
        }
      )
      // Sign in with email and password
      .post(
        "/login",
        async ({ body, set, request }) => {
          try {
            const { email, password, rememberMe } = body;

            const response = await auth.api.signInEmail({
              body: {
                email,
                password,
                rememberMe: rememberMe ?? false,
              },
              request,
            });

            return {
              success: true,
              message: "Logged in successfully",
              data: {
                user: {
                  id: response.user.id,
                  email: response.user.email,
                  name: response.user.name,
                },
              },
            };
          } catch (error) {
            set.status = 401;
            return {
              success: false,
              error: "Invalid email or password",
            };
          }
        },
        {
          body: t.Object({
            email: t.String({
              format: "email",
              error: "Invalid email format",
            }),
            password: t.String({
              error: "Password is required",
            }),
            rememberMe: t.Optional(t.Boolean()),
          }),
        }
      )
      // Get current session (protected route)
      .get(
        "/me",
        async ({ request, set }) => {
          try {
            const session = await auth.api.getSession({
              headers: request.headers,
            });

            if (!session) {
              set.status = 401;
              return {
                success: false,
                error: "Not authenticated",
              };
            }

            return {
              success: true,
              data: {
                user: {
                  id: session.user.id,
                  email: session.user.email,
                  name: session.user.name,
                  emailVerified: session.user.emailVerified,
                  createdAt: session.user.createdAt,
                },
                session: {
                  id: session.session.id,
                  expiresAt: session.session.expiresAt,
                },
              },
            };
          } catch (error) {
            set.status = 401;
            return {
              success: false,
              error: "Invalid session",
            };
          }
        },
        {
          // This route requires authentication
          detail: {
            security: [{ bearerAuth: [] }],
          },
        }
      )
  );
