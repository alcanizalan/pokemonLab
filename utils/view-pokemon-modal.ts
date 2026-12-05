export function getPokemonModalPath(formData: FormData): string | null {
    const value = formData.get("pokemonList");
    if (typeof value !== "string") return null;
    const identifier = value.trim().toLowerCase().replace(/\s+/g, "-");
    return /^[a-z0-9-]+$/.test(identifier) ? `/pokedex/${encodeURIComponent(identifier)}` : null;
}
