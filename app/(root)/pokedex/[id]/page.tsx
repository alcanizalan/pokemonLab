import Image from "next/image";
import { notFound } from "next/navigation";
import { getPokemonByIdOrName } from "@/service/get-pokemon";
import { getPokemonStatLabel } from "@/utils/pokemon-stat-label";
import styles from "./page.module.css";

export default async function PokemonPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const pokemon = await getPokemonByIdOrName(id);

    if (!pokemon) notFound();

    return (
        <section className={styles.pokemonPageContainer}>
            <article className={styles.pokemonContainer}>
                {pokemon.sprites.front_default && <Image
                    src={pokemon.sprites.front_default}
                    alt={pokemon.name}
                    width={200}
                    height={200}
                    className={styles.pokemonImage}
                    unoptimized
                />}
                <pre>{pokemon.name}</pre>
                <div className={styles.pokemonStatsContainer}>
                    {pokemon.stats.map((stat) => (
                        <span key={stat.stat.name}>
                            {getPokemonStatLabel(stat.stat.name)}: {stat.base_stat}
                        </span>
                    ))}
                </div>
            </article>
        </section>
    );
}
