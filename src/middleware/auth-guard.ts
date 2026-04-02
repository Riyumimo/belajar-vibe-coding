import { Elysia, t } from 'elysia';
import { auth } from '../auth';

/**
 * Authentication guard middleware
 * Validates session and adds user context to protected routes
 */
export function authGuard() {
  return new Elysia()
    .decorate('auth', auth)
    .derive(async ({ cookie, set, request }) => {
      const sessionCookie = cookie['better-auth.session_token'];
      
      if (!sessionCookie || !sessionCookie.value) {
        set.status = 401;
        return { 
          user: null,
          session: null,
          error: 'Unauthorized: No session found'
        };
      }

      try {
        const session = await auth.api.getSession({
          headers: request.headers,
        });

        if (!session) {
          set.status = 401;
          return { 
            user: null,
            session: null,
            error: 'Unauthorized: Invalid session'
          };
        }

        return {
          user: session.user,
          session: session.session,
        };
      } catch (error) {
        set.status = 401;
        return { 
          user: null,
          session: null,
          error: 'Unauthorized: ' + (error as Error).message
        };
      }
    });
}

/**
 * Schema for email/password validation
 */
export const authSchema = {
  body: t.Object({
    email: t.String({
      format: 'email',
      error: 'Invalid email format',
    }),
    password: t.String({
      minLength: 8,
      error: 'Password must be at least 8 characters',
    }),
  }),
};
