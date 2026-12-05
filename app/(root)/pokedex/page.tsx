import Link from "next/link";
import Image from "next/image";
import PokedexNav from "@/components/shared/pokedex-paginable/pokedex-paginable";
import { getPokemonList, POKEDEX_SIZE } from "@/service/get-pokemon";
import { getPokemonStatLabel } from "@/utils/pokemon-stat-label";
import styles from "./page.module.css";

export default async function Pokedex({ searchParams }: {
    searchParams: Promise<{ page?: string | string[]; limit?: string | string[] }>;
}) {
    const query = await searchParams;
    const limit = query.limit === "20" ? 20 : query.limit === "30" ? 30 : 10;
    const pageCount = Math.ceil(POKEDEX_SIZE / limit);
    const requestedPage = typeof query.page === "string" ? Number(query.page) : 1;
    const page = Number.isSafeInteger(requestedPage)
        ? Math.min(pageCount, Math.max(1, requestedPage))
        : 1;
    const data = await getPokemonList(limit, (page - 1) * limit);

    return (
        <section className={styles.pokedexContainer}>
            <PokedexNav page={page} limit={limit} pageCount={pageCount} />
            <div className={styles.pokemonListContainer}>
                {data.map((pokemon) => {
                return (
                    <article key={pokemon.id} className={styles.pokemonContainer}>
                        <Link href={`/pokedex/${pokemon.id}`}>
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
                                {pokemon.stats.map((stat) => {
                                return(
                                    <span key={stat.stat.name}>{getPokemonStatLabel(stat.stat.name)}: {stat.base_stat}</span>
                                )
                            })}
                            </div>
                        </Link>
                    </article>
                )
            })}
            </div>


        </section>
    )
}