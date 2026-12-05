"use server";

import { getPokemonByIdOrName, POKEDEX_SIZE } from "./get-pokemon";

export async function getRandomPokemon(previousId?: number) {
    const excludePrevious = Number.isInteger(previousId) && previousId! >= 1 && previousId! <= POKEDEX_SIZE;
    const randomId = Math.floor(Math.random() * (POKEDEX_SIZE - Number(excludePrevious))) + 1;
    const id = excludePrevious && randomId >= previousId! ? randomId + 1 : randomId;
    const pokemon = await getPokemonByIdOrName(id);
    if (!pokemon?.sprites.front_default) throw new Error("Could not load the next round.");
    return { id: pokemon.id, name: pokemon.name, sprite: pokemon.sprites.front_default };
}
