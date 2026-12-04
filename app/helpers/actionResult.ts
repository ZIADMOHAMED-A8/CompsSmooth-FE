import { unstable_rethrow } from "next/navigation";

/**
 * Why this exists: in production, Next.js replaces the message of any error
 * thrown by a Server Action with a generic one ("An error occurred in the
 * Server Components render..."), so messages like "Invalid email or password."
 * never reach the UI. Server Actions therefore *return* their errors, and
 * client hooks turn them back into real Errors with `unwrapAction`.
 */

/** An error whose message is safe and meant to be shown to the user. */
export class ActionError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "ActionError";
    this.status = status;
  }
}

export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; status?: number };

const UNEXPECTED_ERROR_MESSAGE = "Something went wrong. Please try again.";

/** Server side: runs an action body and converts thrown errors into a returned result. */
export async function toActionResult<T>(fn: () => Promise<T>): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await fn() };
  } catch (error) {
    // Let Next.js handle its own control-flow errors (redirect, notFound, ...).
    unstable_rethrow(error);

    if (error instanceof ActionError) {
      return { ok: false, error: error.message, status: error.status };
    }

    // Unexpected failure (network error, bad JSON, bug): keep details in the
    // server logs and show the user a generic message.
    console.error("Server action failed:", error, (error as { cause?: unknown })?.cause);
    return { ok: false, error: UNEXPECTED_ERROR_MESSAGE };
  }
}

/** Client side: wraps a Server Action so it resolves with data or throws an Error carrying the server's message. */
export function unwrapAction<Args extends unknown[], T>(
  action: (...args: Args) => Promise<ActionResult<T>>
) {
  return async (...args: Args): Promise<T> => {
    const result = await action(...args);

    if (!result.ok) {
      throw new ActionError(result.error, result.status);
    }

    return result.data;
  };
}
