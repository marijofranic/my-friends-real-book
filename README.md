# MY FRIENDS — Interactive Book

A realistic interactive hardcover book built from the five pages of the supplied PDF, with full-page page-turn interactions, Rajko/Luka/Jure illustrations, and an optional AI-generated narrator API.

## Run locally

Serve the repository root as a static site with the `/api/narrate` Vercel function available. For example, deploy through Vercel or use `vercel dev`.

## Narrator setup

Set these Vercel environment variables (server-side only):

- `ELEVENLABS_API_KEY`
- `ELEVENLABS_VOICE_ID`

The narrator endpoint is `POST /api/narrate` and streams generated MP3 audio. Do not commit credentials.

## Reading

Open the cover, drag individual pages to turn them, use the CLOSE control to return to the cover, and use the audio icon to read the current page aloud.
