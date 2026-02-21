import type { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
  const entries = Object.keys(state.pokedex);

  if (entries.length === 0) {
    console.log("Your Pokedex is empty.");
    return;
  }

  console.log("Your Pokedex:");
  for (const name of entries) {
    console.log(` - ${name}`);
  }
}
