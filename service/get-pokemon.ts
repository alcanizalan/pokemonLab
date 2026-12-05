import type { PokemonDetail, PokemonUrl } from "@/types/pokemonType";

const API_URL = "https://pokeapi.co/api/v2/pokemon";
const CACHE_OPTIONS = { next: { revalidate: 86400 } };
export const POKEDEX_SIZE = 1025;

async function fetchPokemon(url: string): Promise<PokemonDetail | null> {
    const response = await fetch(url, CACHE_OPTIONS);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error("Could not load Pokémon data.");
    return response.json();
}

export async function getPokemonList(limit: number, offset: number): Promise<PokemonDetail[]> {
    const size = Math.min(limit, POKEDEX_SIZE - offset);
    const response = await fetch(`${API_URL}?limit=${size}&offset=${offset}`, CACHE_OPTIONS);
    if (!response.ok) throw new Error("Could not load the Pokédex.");
    const { results }: { results: PokemonUrl[] } = await response.json();
    const details = await Promise.all(results.map(({ url }) => fetchPokemon(url)));
    return details.filter((pokemon) => pokemon !== null);
}

export async function getPokemonByIdOrName(idOrName: string | number) {
    const identifier = String(idOrName).trim().toLowerCase();
    if (!/^[a-z0-9-]+$/.test(identifier)) return null;
    return fetchPokemon(`${API_URL}/${identifier}/`);
}

export async function getRandomPokemon() {
    const randomId = Math.floor(Math.random() * POKEDEX_SIZE) + 1;
    return fetchPokemon(`${API_URL}/${randomId}/`);
}