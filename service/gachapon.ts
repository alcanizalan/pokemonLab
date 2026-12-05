"use server";

import { createClient } from "@/lib/supabase/server";
import { getRandomPokemon } from "./get-pokemon";

export async function spinGachapon() {
    const supabase = await createClient();
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return { status: "login_required" } as const;

    const pokemon = await getRandomPokemon().catch(() => null);
    if (!pokemon) return { status: "draw_failed" } as const;

    const { error } = await supabase.from("user_pokemon").insert({
        user_id: user.id,
        pokemon_id: pokemon.id,
    });

    if (error) {
        console.error("Could not save Gachapon Pokémon:", error.code);
        return { status: "save_failed" } as const;
    }

    return { status: "saved", pokemon } as const;
}
