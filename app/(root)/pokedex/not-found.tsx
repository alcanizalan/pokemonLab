import Link from "next/link";

export default function PokemonNotFound() {
    return (
        <section>
            <h1>Pokémon not found</h1>
            <Link href="/pokedex">Return to the Pokédex</Link>
        </section>
    );
}
