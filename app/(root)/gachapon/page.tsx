"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { spinGachapon } from "@/service/gachapon";
import type { PokemonDetail } from "@/types/pokemonType";

export default function Gachapon() {
    const [pokemon, setPokemon] = useState<PokemonDetail | null>(null);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState<"login_required" | "draw_failed" | "save_failed" | null>(null);

    async function handleSpin() {
        if (pending) return;
        setPending(true);
        setPokemon(null);
        setError(null);
        try {
            const result = await spinGachapon();
            if (result.status === "saved") setPokemon(result.pokemon);
            else setError(result.status);
        } catch {
            setError("save_failed");
        } finally {
            setPending(false);
        }
    }

    return (
        <section>
            <h1>Gachapon</h1>
            {pokemon && (
                <div>
                    <h2>{pokemon.name}</h2>
                    {pokemon.sprites.front_default && (
                        <Image src={pokemon.sprites.front_default} alt={pokemon.name} width={96} height={96} unoptimized />
                    )}
                </div>
            )}
            {error === "login_required" && <p role="alert"><Link href="/login">Log in</Link> to save your Pokémon.</p>}
            {error === "draw_failed" && <p role="alert">Could not draw a Pokémon. Try again.</p>}
            {error === "save_failed" && <p role="alert">Could not save the Pokémon. Check your collection before trying again.</p>}
            <button type="button" onClick={handleSpin} disabled={pending}>
                {pending ? "Drawing…" : "Spin"}
            </button>
        </section>
    );
}
