# Pokémon Lab

A Next.js and TypeScript project with a paginated Pokédex, Pokémon details and a silhouette guessing game. Pokémon data comes from PokéAPI. Supabase Auth handles account registration and login.

## Local setup

1. Run `npm ci`.
2. Create `.env.local` with `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from your Supabase project.
3. Set the Supabase Auth site URL for local email confirmations to `http://localhost:3000`.
4. Run `npm run dev` and open [localhost:3000](http://localhost:3000).

Run `npm run lint` and `npm run build` before deploying. The farm, points and Gachapon rewards are planned.
