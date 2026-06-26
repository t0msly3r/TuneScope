"use client";

import { createAuthClient } from "better-auth/client";
import { useRouter } from "next/navigation";

const authClient = createAuthClient();

export function SignOutButton() {
  const router = useRouter();

  return (
    <button
      onClick={async () => {
        await authClient.signOut();
        router.push("/");
        router.refresh();
      }}
      className="rounded-lg bg-zinc-800 px-4 py-2 text-sm text-zinc-300 transition-colors hover:bg-zinc-700"
    >
      Sign out
    </button>
  );
}
