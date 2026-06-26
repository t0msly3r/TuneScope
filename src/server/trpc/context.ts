import type { inferAsyncReturnType } from "@trpc/server";
import { auth } from "../auth";

export async function createContext(req: Request) {
  const session = await auth.api.getSession({ headers: req.headers });

  return { req, session };
}

export type Context = inferAsyncReturnType<typeof createContext>;
