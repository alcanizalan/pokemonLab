const STAT_LABELS: Record<string, string> = {
    attack: "ATK",
    defense: "DEF",
    hp: "HP",
    "special-attack": "SPA",
    "special-defense": "SP. DEF",
    speed: "SPE",
};

export function getPokemonStatLabel(name: string) {
    return STAT_LABELS[name] ?? name.toUpperCase();
}
