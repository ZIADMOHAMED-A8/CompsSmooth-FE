"use client";

import { createContext, useContext, type ReactNode } from "react";

const AuthStateContext = createContext(false);

/**
 * Exposes whether the visitor is signed in, as read from the session cookie on
 * the server (root layout). Client hooks use it to skip user-data requests for
 * logged-out visitors; `router.refresh()` after login/logout updates it.
 */
export function AuthStateProvider({
  isAuthenticated,
  children,
}: {
  isAuthenticated: boolean;
  children: ReactNode;
}) {
  return <AuthStateContext.Provider value={isAuthenticated}>{children}</AuthStateContext.Provider>;
}

export function useIsAuthenticated() {
  return useContext(AuthStateContext);
}
