"use client";

import { trpc } from "@/trpc/client";

function msToMinutes(ms: number) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function TopTracks() {
  const { data: tracks, isLoading, error } = trpc.spotify.topTracks.useQuery({});

  if (isLoading) {
    return (
      <div>
        <h2 className="mb-4 text-xl font-semibold">Top Tracks</h2>
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 rounded-lg bg-zinc-800/50 p-3">
              <div className="h-14 w-14 animate-pulse rounded bg-zinc-700" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-40 animate-pulse rounded bg-zinc-700" />
                <div className="h-3 w-24 animate-pulse rounded bg-zinc-700" />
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
        Failed to load tracks: {error.message}
      </div>
    );
  }

  if (!tracks?.length) {
    return (
      <div className="rounded-lg bg-zinc-800/50 p-6 text-center text-zinc-500">
        Not enough listening data this month.
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Top Tracks</h2>
      <div className="space-y-2">
        {tracks.map((track, i) => (
          <a
            key={track.name + track.artist}
            href={track.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg bg-zinc-800/30 p-3 transition-colors hover:bg-zinc-800/60"
          >
            <span className="w-6 text-right text-sm text-zinc-500">{i + 1}</span>
            {track.image ? (
              <img
                src={track.image}
                alt={track.name}
                className="h-14 w-14 rounded object-cover"
              />
            ) : (
              <div className="h-14 w-14 rounded bg-zinc-700" />
            )}
            <div className="flex-1 min-w-0">
              <p className="truncate font-medium">{track.name}</p>
              <p className="truncate text-sm text-zinc-400">{track.artist}</p>
            </div>
            <span className="text-sm text-zinc-500">{msToMinutes(track.durationMs)}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
