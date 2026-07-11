import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { fetchPokemonList, fetchPokemonDetail, fetchAllPokemonNames, fetchPokemonDetailsForList, getPokemonIdFromUrl } from "../api/pokeApi";

export const useAllPokemonList = () => {
  return useQuery({
    queryKey: ["allPokemonNames"],
    queryFn: fetchAllPokemonNames,
    staleTime: Infinity, // Never stale, since it's just names/urls
  });
};

export const usePokemonSearch = (searchQuery: string, allPokemon: {name: string, url: string}[] | undefined) => {
  return useQuery({
    queryKey: ["pokemonSearch", searchQuery],
    queryFn: async () => {
      if (!allPokemon) return [];
      const lowerQuery = searchQuery.toLowerCase();
      
      // Filter by name or ID
      const filtered = allPokemon.filter((p) => {
        const id = getPokemonIdFromUrl(p.url);
        return p.name.includes(lowerQuery) || id === lowerQuery;
      });

      // Limit to 20 results for performance
      const topResults = filtered.slice(0, 20);
      return fetchPokemonDetailsForList(topResults);
    },
    enabled: !!searchQuery && !!allPokemon,
  });
};

export const usePokemonList = () => {
  return useInfiniteQuery({
    queryKey: ["pokemonList"],
    queryFn: ({ pageParam = 0 }) => fetchPokemonList(pageParam),
    getNextPageParam: (lastPage) => lastPage.nextOffset,
    initialPageParam: 0,
  });
};

export const usePokemonDetail = (id: string) => {
  return useQuery({
    queryKey: ["pokemonDetail", id],
    queryFn: () => fetchPokemonDetail(id),
    enabled: !!id,
  });
};
