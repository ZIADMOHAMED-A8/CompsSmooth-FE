import { auth } from "@/app/auth";
import { ActionError } from "@/app/helpers/actionResult";
import { UNAUTHENTICATED_STATUS } from "@/app/helpers/authStatus";

/**
 * Server-side auth guard for Server Actions that touch user data or run comps.
 * Throws a 401 ActionError (returned to the client as `{ ok: false, status: 401 }`)
 * so no request is ever sent to the backend without a session.
 */
export async function requireAccessToken(message = "Please log in to continue."): Promise<string> {
  const session = await auth();

  if (!session?.accessToken) {
    throw new ActionError(message, UNAUTHENTICATED_STATUS);
  }

  return session.accessToken;
}
