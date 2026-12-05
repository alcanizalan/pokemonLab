"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getRandomPokemon } from "@/service/guess-pokemon";
import styles from "./page.module.css";

export default function WhosThatPokemon() {
    const [pokemon, setPokemon] = useState<Awaited<ReturnType<typeof getRandomPokemon>>>();
    const [feedback, setFeedback] = useState("");
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [solved, setSolved] = useState(false);

    useEffect(() => {
        let active = true;
        getRandomPokemon()
            .then((round) => { if (active) setPokemon(round); })
            .catch(() => { if (active) setLoadError(true); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, []);

    async function nextRound() {
        setLoading(true);
        setLoadError(false);
        try {
            setPokemon(await getRandomPokemon(pokemon?.id));
            setFeedback("");
            setSolved(false);
        } catch {
            setLoadError(true);
        } finally {
            setLoading(false);
        }
    }

    function submitGuess(formData: FormData) {
        if (!pokemon || solved || loading) return;
        const guess = String(formData.get("pokemonName") ?? "").trim().toLowerCase().replace(/\s+/g, "-");
        if (guess === pokemon.name) {
            setSolved(true);
            setFeedback(`Correct! It was ${pokemon.name}.`);
        } else {
            setFeedback("Try again.");
        }
    }

    return (
        <section className={styles.section}>
            <div className={styles.whosThatPokemonContainer}>
                <h1>Who&apos;s that Pokémon?</h1>
                {pokemon && (
                    <Image
                        src={pokemon.sprite}
                        alt={solved ? pokemon.name : "Mystery Pokémon silhouette"}
                        width={200}
                        height={200}
                        style={solved ? undefined : { filter: "brightness(0)" }}
                        unoptimized
                    />
                )}
                {pokemon && !solved && (
                    <form action={submitGuess}>
                        <input type="text" aria-label="Pokémon name" name="pokemonName" required />
                        <button type="submit">Guess</button>
                    </form>
                )}
                <p role="status">{loading ? "Loading Pokémon…" : feedback}</p>
                {loadError && <p role="alert">Could not load the next Pokémon.</p>}
                {(solved || loadError) && (
                    <button type="button" onClick={nextRound} disabled={loading}>
                        {loadError ? "Retry" : "Next Pokémon"}
                    </button>
                )}
            </div>
        </section>
    );
}
