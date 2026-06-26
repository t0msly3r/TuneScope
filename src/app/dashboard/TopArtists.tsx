"use client";

import { trpc } from "@/trpc/client";

export function TopArtists() {
  const { data: artists, isLoading, error } = trpc.spotify.topArtists.useQuery({});

  if (isLoading) {
    return (
      <div>
        <h2 className="mb-4 text-xl font-semibold">Top Artists</h2>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg bg-zinc-800/50 p-3">
              <div className="h-14 w-14 animate-pulse rounded-full bg-zinc-700" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 animate-pulse rounded bg-zinc-700" />
                <div className="h-3 w-20 animate-pulse rounded bg-zinc-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg bg-red-900/20 p-4 text-red-400">
        Failed to load artists: {error.message}
      </div>
    );
  }

  if (!artists?.length) {
    return (
      <div className="rounded-lg bg-zinc-800/50 p-6 text-center text-zinc-500">
        Not enough listening data this month.
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Top Artists</h2>
      <div className="space-y-2">
        {artists.map((artist, i) => (
          <a
            key={artist.name}
            href={artist.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg bg-zinc-800/30 p-3 transition-colors hover:bg-zinc-800/60"
          >
            <span className="w-6 text-right text-sm text-zinc-500">{i + 1}</span>
            {artist.image ? (
              <img
                src={artist.image}
                alt={artist.name}
                className="h-14 w-14 rounded-full object-cover"
              />
            ) : (
              <div className="h-14 w-14 rounded-full bg-zinc-700" />
            )}
            <div className="flex-1 min-w-0">
              <p className="truncate font-medium">{artist.name}</p>
              <p className="truncate text-sm text-zinc-400">
                {artist.genres.slice(0, 2).join(", ")}
              </p>
            </div>
            <span className="text-sm text-zinc-500">{artist.popularity}%</span>
          </a>
        ))}
      </div>
    </div>
  );
}
