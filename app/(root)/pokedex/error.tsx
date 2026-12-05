"use client";

export default function PokedexError({ reset }: { reset: () => void }) {
    return (
        <section>
            <h1>The Pokédex is temporarily unavailable</h1>
            <button type="button" onClick={reset}>Try again</button>
        </section>
    );
}
