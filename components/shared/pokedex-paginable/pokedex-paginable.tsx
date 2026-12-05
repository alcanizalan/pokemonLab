"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { getPokemonModalPath } from "@/utils/view-pokemon-modal";
import styles from "./pokedex-paginable.module.css";

export default function PokedexNav({ page, limit, pageCount }: {
    page: number;
    limit: number;
    pageCount: number;
}) {
    const router = useRouter();
    const pages = Array.from({ length: 5 }, (_, index) => page + index - 2)
        .filter((number) => number >= 1 && number <= pageCount);
    const pageUrl = (number: number, size = limit) => `/pokedex?page=${number}&limit=${size}`;

    return (
        <div className={styles.pokedexNavContainer}>
            <nav className={styles.pageNav} aria-label="Pokédex pages">
                {page > 1 && <Link className={styles.buttonNav} href={pageUrl(page - 1)} aria-label="Previous page">&lt;</Link>}
                {pages.map((number) => number === page
                    ? <span className={styles.buttonNav} key={number} aria-current="page">{number}</span>
                    : <Link className={styles.buttonNav} key={number} href={pageUrl(number)}>{number}</Link>
                )}
                {page < pageCount && <Link className={styles.buttonNav} href={pageUrl(page + 1)} aria-label="Next page">&gt;</Link>}
            </nav>
            <nav className={styles.numberPokemons} aria-label="Pokémon per page">
                {[10, 20, 30].map((size) => (
                    <Link className={styles.buttonNav} key={size} href={pageUrl(1, size)} aria-current={size === limit ? "true" : undefined}>{size}</Link>
                ))}
            </nav>
            <form className={styles.searchPokemon} action={(formData) => {
                const path = getPokemonModalPath(formData);
                if (path) router.push(path);
            }}>
                <input type="text" name="pokemonList" aria-label="Pokémon name or number" required />
                <button className={styles.buttonNav} type="submit">Go</button>
            </form>
        </div>
    );
}
