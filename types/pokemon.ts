export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonDetailResponse {
  id: number;
  name: string;
  types: PokemonType[];
  height: number;
  weight: number;
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
}

export interface PokemonSpeciesResponse {
  flavor_text_entries: {
    flavor_text: string;
    language: {
      name: string;
    };
  }[];
}

export interface AppPokemon {
  id: string;
  number: string;
  name: string;
  image: string;
  color: string;
}

export interface AppPokemonDetail extends AppPokemon {
  types: string[];
  description: string;
  height: number;
  weight: number;
  stats: { name: string; value: number }[];
  weaknesses: string[];
}
