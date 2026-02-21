import type { State } from "./state.js";

export async function commandCatch(
  state: State,
  ...args: string[]
): Promise<void> {
  const pokemonName = args[0];

  if (!pokemonName) {
    console.log("Please provide a Pokemon name");
    return;
  }

  console.log(`Throwing a Pokeball at ${pokemonName}...`);

let pokemon;

try {
  pokemon = await state.pokeapi.fetchPokemon(pokemonName);
} catch {
  console.log("Pokemon not found");
  return;
}
  // Higher base_experience => harder to catch
  const chance = Math.max(0.05, 1 - pokemon.base_experience / 400);
  const roll = Math.random();

  if (roll < chance) {
  console.log(`${pokemon.name} was caught!`);
  console.log("You may now inspect it with the inspect command.");
  state.pokedex[pokemon.name] = pokemon;
  return;
}

  console.log(`${pokemon.name} escaped!`);
}
