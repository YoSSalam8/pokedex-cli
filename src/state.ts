import { createInterface, type Interface} from "node:readline";
import {PokeAPI} from "./pokeapi.js";
import { Cache } from "./pokecache.js";
import type { Pokemon } from "./pokeapi.js";

export type CLICommand ={
   name:string;
   description:string;
   callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State ={
   rl:Interface;
   commands: Record<string,CLICommand>;
   pokeapi:PokeAPI;
   nextLocationsURL: string | null;
   prevLocationsURL: string | null;
   pokedex: Record<string, Pokemon>;
};

export function initState(): State {
   const rl= createInterface({
     input: process.stdin,
     output: process.stdout,
     prompt: "Pokedex > ",
});

return {
   rl,
   commands: {},
   pokeapi: new PokeAPI(new Cache (5*60*1000)),
   pokedex: {},
   nextLocationsURL: null,
   prevLocationsURL: null,

 };
}

