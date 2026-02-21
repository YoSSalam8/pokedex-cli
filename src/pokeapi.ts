import { Cache } from "./pokecache.js";

export type NamedAPIResource = {
  name: string;
  url: string;
};

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
};

export type PokemonEncounter = {
  pokemon: NamedAPIResource;
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: PokemonEncounter[];
};

export type PokemonStat = {
  base_stat: number;
  stat: {
    name: string;
    url: string;
  };
};

export type PokemonType = {
  slot: number;
  type: {
    name: string;
    url: string;
  };
};

export type Pokemon = {
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  stats: PokemonStat[];
  types: PokemonType[];
};

 
export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache;

  constructor (cache: Cache){
  this.cache=cache;
}
  private async getJSON<T>(url: string): Promise<T> {
  const cached = this.cache.get<T>(url);
  if (cached !== undefined) {
    return cached;
  }

  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`PokeAPI error: ${res.status}`);
  }

  const data = (await res.json()) as T;
  this.cache.add<T>(url, data);
  return data;
}


  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url =
      pageURL ?? `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;

    return this.getJSON<ShallowLocations>(url);
  }

  async fetchLocation(locationName: string): Promise<Location> {
    return this.getJSON<Location>(
      `${PokeAPI.baseURL}/location-area/${locationName}`
    );
  }

async fetchPokemon(pokemonName: string): Promise<Pokemon> {
  return this.getJSON<Pokemon>(`${PokeAPI.baseURL}/pokemon/${pokemonName}`);
}

}
