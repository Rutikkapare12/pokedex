import { PokemonListResponse, PokemonDetailResponse, PokemonSpeciesResponse, AppPokemon, AppPokemonDetail } from "../types/pokemon";
import { Colors } from "../constants/Colors";

const BASE_URL = "https://pokeapi.co/api/v2";

const TYPE_COLORS: Record<string, string> = {
  grass: Colors.cardGrass || "#b4dcd0",
  fire: Colors.cardFire || "#f4ccb2",
  water: "#b2dbed",
  bug: "#c2d184",
  normal: "#e0e0e0",
  poison: "#c59ee0",
  electric: "#f8e69e",
  ground: "#e2c595",
  fighting: "#d69e9e",
  psychic: "#e6a5c1",
  rock: "#c8bcae",
  ghost: "#b2a2cc",
  ice: "#b2e0e0",
  dragon: "#a5a5e6",
  dark: "#9e9e9e",
  steel: "#ccd1d1",
  fairy: "#f2c2e0",
};

export const getPokemonIdFromUrl = (url: string) => {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
};

export const getImageUrl = (id: string) => {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
};

const formatNumber = (id: string) => id.padStart(3, "0");

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export const fetchPokemonDetailsForList = async (items: PokemonListItem[]): Promise<AppPokemon[]> => {
  return Promise.all(
    items.map(async (item) => {
      const id = getPokemonIdFromUrl(item.url);
      
      const detailRes = await fetch(`${BASE_URL}/pokemon/${id}`);
      let color = TYPE_COLORS.normal;
      if (detailRes.ok) {
        const detailData: PokemonDetailResponse = await detailRes.json();
        const primaryType = detailData.types[0]?.type.name;
        if (primaryType && TYPE_COLORS[primaryType]) {
          color = TYPE_COLORS[primaryType];
        }
      }

      return {
        id,
        number: formatNumber(id),
        name: capitalize(item.name),
        image: getImageUrl(id),
        color,
      };
    })
  );
};

export const fetchAllPokemonNames = async (): Promise<PokemonListItem[]> => {
  const response = await fetch(`${BASE_URL}/pokemon?limit=10000`);
  if (!response.ok) throw new Error("Failed to fetch full list");
  const data: PokemonListResponse = await response.json();
  return data.results;
};

export const fetchPokemonList = async (pageParam = 0): Promise<{ results: AppPokemon[], nextOffset: number | null }> => {
  const limit = 20;
  const offset = pageParam;
  
  const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!response.ok) throw new Error("Failed to fetch pokemon list");
  const data: PokemonListResponse = await response.json();

  const results = await fetchPokemonDetailsForList(data.results);

  return {
    results,
    nextOffset: data.next ? offset + limit : null,
  };
};

export const fetchPokemonDetail = async (id: string): Promise<AppPokemonDetail> => {
  const [detailRes, speciesRes] = await Promise.all([
    fetch(`${BASE_URL}/pokemon/${id}`),
    fetch(`${BASE_URL}/pokemon-species/${id}`),
  ]);

  if (!detailRes.ok) throw new Error("Failed to fetch pokemon details");
  
  const detailData: PokemonDetailResponse = await detailRes.json();
  
  let description = "";
  if (speciesRes.ok) {
    const speciesData: PokemonSpeciesResponse = await speciesRes.json();
    const englishEntry = speciesData.flavor_text_entries.find(e => e.language.name === "en");
    if (englishEntry) {
      description = englishEntry.flavor_text.replace(/\n|\f/g, " ");
    }
  }

  const primaryType = detailData.types[0]?.type.name || "normal";
  const color = TYPE_COLORS[primaryType] || TYPE_COLORS.normal;

  // Fetch type details for weaknesses
  const typeUrls = detailData.types.map(t => t.type.url);
  const typeResponses = await Promise.all(typeUrls.map(url => fetch(url)));
  const typeDatas = await Promise.all(typeResponses.map(res => res.json()));
  
  const weaknessesSet = new Set<string>();
  typeDatas.forEach(typeData => {
    typeData.damage_relations.double_damage_from.forEach((dmg: any) => {
      weaknessesSet.add(capitalize(dmg.name));
    });
  });

  return {
    id: detailData.id.toString(),
    number: formatNumber(detailData.id.toString()),
    name: capitalize(detailData.name),
    image: getImageUrl(detailData.id.toString()),
    color,
    types: detailData.types.map(t => capitalize(t.type.name)),
    height: detailData.height,
    weight: detailData.weight,
    stats: detailData.stats.map(s => ({
      name: capitalize(s.stat.name),
      value: s.base_stat,
    })),
    description,
    weaknesses: Array.from(weaknessesSet),
  };
};
