import { auth } from "@/server/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { TopArtists } from "./TopArtists";
import { TopTracks } from "./TopTracks";
import { SignOutButton } from "./SignOutButton";

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/");
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Spotify Stats</h1>
          <p className="text-zinc-400">
            Welcome, {session.user.name}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {session.user.image && (
            <img
              src={session.user.image}
              alt={session.user.name}
              className="h-8 w-8 rounded-full"
            />
          )}
          <SignOutButton />
        </div>
      </header>

      <div className="mb-6">
        <p className="text-sm text-zinc-500">
          Showing your top artists and tracks from the past month{" "}
          <span className="text-zinc-400">(short_term)</span>
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <TopArtists />
        <TopTracks />
      </div>
    </div>
  );
}
