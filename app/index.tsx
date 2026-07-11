import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../constants/Colors";
import { Feather, Ionicons } from "@expo/vector-icons";
import PokemonCard from "../components/PokemonCard";
import { usePokemonList, useAllPokemonList, usePokemonSearch } from "../hooks/usePokemon";
import { AppPokemon } from "../types/pokemon";
import { useState, useEffect } from "react";

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  // Debounce the search query to avoid spamming the API while typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Hook for infinite scrolling (used when not searching)
  const { 
    data: infiniteData, 
    isLoading: isInfiniteLoading, 
    isError: isInfiniteError, 
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage 
  } = usePokemonList();

  // Hook to fetch the full list of names (used for search filtering)
  const { data: allPokemonNames } = useAllPokemonList();

  // Hook for search results
  const { 
    data: searchResults, 
    isLoading: isSearchLoading,
    isError: isSearchError
  } = usePokemonSearch(debouncedQuery, allPokemonNames);

  const isSearching = debouncedQuery.length > 0;
  
  // Choose which data to display
  const displayData = isSearching 
    ? searchResults || []
    : (infiniteData ? infiniteData.pages.flatMap((page) => page.results) : []);

  const isLoading = isSearching ? isSearchLoading : isInfiniteLoading;
  const isError = isSearching ? isSearchError : isInfiniteError;

  const renderItem = ({ item }: { item: AppPokemon }) => (
    <PokemonCard pokemon={item} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pokédex</Text>
        <Text style={styles.subtitle}>
          Search for a Pokémon by name or using its National Pokédex number.
        </Text>
        
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Feather
              name="search"
              size={20}
              color={Colors.textSecondary}
              style={styles.searchIcon}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Name or number"
              placeholderTextColor={Colors.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {isLoading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={Colors.filterButton} />
        </View>
      ) : isError ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>Failed to load Pokémon data.</Text>
        </View>
      ) : (
        <FlatList
          data={displayData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          onEndReached={() => {
            if (!isSearching && hasNextPage) {
              fetchNextPage();
            }
          }}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage && !isSearching ? (
              <ActivityIndicator style={styles.footerLoader} color={Colors.filterButton} />
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.centerContainer}>
              <Text style={styles.emptyText}>No Pokémon found!</Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 24,
    lineHeight: 24,
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.searchBackground,
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 56,
    marginRight: 16,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.textPrimary,
  },
  filterButton: {
    width: 56,
    height: 56,
    backgroundColor: Colors.filterButton,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "red",
    fontSize: 16,
  },
  footerLoader: {
    marginVertical: 16,
  },
});

