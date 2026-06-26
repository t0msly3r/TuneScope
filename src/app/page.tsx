import { auth } from "@/server/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SignInButton } from "./SignInButton";

export default async function Home() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-4">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Spotify Stats</h1>
      <p className="max-w-md text-center text-zinc-400 text-lg">
        See your most listened artists and tracks from the past month.
      </p>
      <SignInButton />
    </div>
  );
}
