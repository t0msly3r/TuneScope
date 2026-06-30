import { z } from "zod";
import { SpotifyApi } from "@spotify/web-api-ts-sdk";
import { protectedProcedure, router } from "..";
import { getDb } from "@/server/db";
import { account } from "@/db/schema";
import { eq } from "drizzle-orm";

// Helper to work around Spotify SDK's strict number literal types
type Limit = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
  21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 | 40 |
  41 | 42 | 43 | 44 | 45 | 46 | 47 | 48 | 49 | 50;

async function getSpotifyClient(userId: string) {
  const accts = await getDb()
    .select()
    .from(account)
    .where(eq(account.userId, userId));
  const spotifyAccount = accts.find((a) => a.providerId === "spotify");
  if (!spotifyAccount?.accessToken) {
    throw new Error("No Spotify account linked");
  }

  const expiresIn = spotifyAccount.accessTokenExpiresAt
    ? Math.max(0, Math.floor((spotifyAccount.accessTokenExpiresAt.getTime() - Date.now()) / 1000))
    : 3600;

  return SpotifyApi.withAccessToken(process.env.SPOTIFY_CLIENT_ID!, {
    access_token: spotifyAccount.accessToken,
    token_type: "Bearer",
    expires_in: expiresIn,
    refresh_token: spotifyAccount.refreshToken ?? "",
  });
}

export const spotifyRouter = router({
  topArtists: protectedProcedure
    .input(
      z.object({
        timeRange: z.enum(["short_term", "medium_term", "long_term"]).default("short_term"),
        limit: z.number().min(1).max(50).default(20),
      }),
    )
    .query(async ({ ctx, input }) => {
      const sdk = await getSpotifyClient(ctx.session.user.id);
      const response = await sdk.currentUser.topItems("artists", input.timeRange, input.limit as Limit);
      return response.items.map((artist) => ({
        name: artist.name,
        image: artist.images[0]?.url ?? null,
        genres: artist.genres,
        popularity: artist.popularity,
        externalUrl: artist.external_urls.spotify,
        followers: artist.followers.total,
      }));
    }),

  topTracks: protectedProcedure
    .input(
      z.object({
        timeRange: z.enum(["short_term", "medium_term", "long_term"]).default("short_term"),
        limit: z.number().min(1).max(50).default(20),
      }),
    )
    .query(async ({ ctx, input }) => {
      const sdk = await getSpotifyClient(ctx.session.user.id);
      const response = await sdk.currentUser.topItems("tracks", input.timeRange, input.limit as Limit);
      return response.items.map((track) => ({
        name: track.name,
        artist: track.artists.map((a) => a.name).join(", "),
        album: track.album.name,
        image: track.album.images[0]?.url ?? null,
        durationMs: track.duration_ms,
        externalUrl: track.external_urls.spotify,
        previewUrl: track.preview_url,
      }));
    }),
});
