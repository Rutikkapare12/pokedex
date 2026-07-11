import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../../constants/Colors";
import { usePokemonDetail } from "../../hooks/usePokemon";

const TABS = ["Forms", "Detail", "Types", "Stats", "Weaknesses"];

export default function PokemonDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const { data: pokemon, isLoading, isError } = usePokemonDetail(id as string);

  const [activeTab, setActiveTab] = useState("Forms");
  const [activeFormIndex, setActiveFormIndex] = useState(0);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.textPrimary} />
      </SafeAreaView>
    );
  }

  if (isError || !pokemon) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.errorText}>Failed to load Pokémon details.</Text>
      </SafeAreaView>
    );
  }

  // Fallback to the main image since forms fetch is complex in PokeAPI
  const forms = [{ image: pokemon.image }];
  const activeImage = forms[activeFormIndex].image;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Feather name="arrow-left" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>{pokemon.name}</Text>
          <Text style={styles.headerSubtitle}>{pokemon.number}</Text>
        </View>
        <View style={styles.headerRightSpacer} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.imageCard, { backgroundColor: pokemon.color }]}>
          <Image
            source={activeImage}
            style={styles.heroImage}
            contentFit="contain"
            transition={300}
          />
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.tabsContainer}
          contentContainerStyle={styles.tabsContent}
        >
          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={[
                styles.tab,
                activeTab === tab && [
                  styles.activeTab,
                  { backgroundColor: pokemon.color },
                ],
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.activeTabText,
                ]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {activeTab === "Forms" && (
          <View style={styles.contentSection}>
            <View style={styles.formsContainer}>
              {forms.map((form, index) => {
                const isActive = index === activeFormIndex;
                return (
                  <TouchableOpacity
                    key={index}
                    onPress={() => setActiveFormIndex(index)}
                    style={[
                      styles.formCard,
                      {
                        backgroundColor: isActive
                          ? Colors.formBackgroundActive
                          : Colors.formBackgroundInactive,
                      },
                    ]}
                  >
                    <Image
                      source={form.image}
                      style={[styles.formImage]}
                      contentFit="contain"
                    />
                  </TouchableOpacity>
                );
              })}
            </View>

            {pokemon.description ? (
              <View style={styles.descriptionContainer}>
                <Text style={styles.descriptionTitle}>Description</Text>
                <Text style={styles.descriptionText}>
                  {pokemon.description}
                </Text>
              </View>
            ) : null}
          </View>
        )}

        {activeTab === "Detail" && (
          <View style={styles.contentSection}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Height</Text>
              <Text style={styles.detailValue}>{pokemon.height / 10} m</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Weight</Text>
              <Text style={styles.detailValue}>{pokemon.weight / 10} kg</Text>
            </View>
            {pokemon.description ? (
              <View style={[styles.descriptionContainer, { marginTop: 16 }]}>
                <Text style={styles.descriptionTitle}>Pokédex Entry</Text>
                <Text style={styles.descriptionText}>
                  {pokemon.description}
                </Text>
              </View>
            ) : null}
          </View>
        )}

        {activeTab === "Types" && (
          <View style={[styles.contentSection, styles.typesContainer]}>
            {pokemon.types.map((type) => (
              <View
                key={type}
                style={[styles.typeBadge, { backgroundColor: pokemon.color }]}
              >
                <Text style={styles.typeText}>{type}</Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === "Stats" && (
          <View style={styles.contentSection}>
            {pokemon.stats.map((stat) => (
              <View key={stat.name} style={styles.statRow}>
                <Text style={styles.statLabel}>{stat.name}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <View style={styles.statBarContainer}>
                  <View
                    style={[
                      styles.statBarFill,
                      {
                        width: `${Math.min(stat.value, 100)}%`,
                        backgroundColor: pokemon.color,
                      },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  centerContainer: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    color: "red",
    fontSize: 16,
    marginTop: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 8,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.textPrimary,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  headerRightSpacer: {
    width: 40,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  imageCard: {
    marginHorizontal: 24,
    borderRadius: 32,
    height: 320,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  heroImage: {
    width: 250,
    height: 250,
  },
  tabsContainer: {
    marginBottom: 24,
  },
  tabsContent: {
    paddingHorizontal: 24,
    alignItems: "center",
  },
  tab: {
    marginRight: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 24,
    backgroundColor: Colors.searchBackground,
  },
  activeTab: {
    // Background color applied dynamically based on pokemon.color
  },
  tabText: {
    fontSize: 15,
    fontWeight: "600",
    color: Colors.tabInactiveText,
  },
  activeTabText: {
    color: "#fff",
    fontWeight: "700",
  },
  contentSection: {
    paddingHorizontal: 24,
  },
  formsContainer: {
    flexDirection: "row",
    marginBottom: 24,
  },
  formCard: {
    width: 64,
    height: 64,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  formImage: {
    width: 48,
    height: 48,
  },
  descriptionContainer: {
    marginTop: 8,
  },
  descriptionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  detailRow: {
    flexDirection: "row",
    marginBottom: 12,
  },
  detailLabel: {
    width: 100,
    fontSize: 16,
    color: Colors.textSecondary,
    fontWeight: "600",
  },
  detailValue: {
    fontSize: 16,
    color: Colors.textPrimary,
    fontWeight: "500",
  },
  typesContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  typeBadge: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    marginBottom: 12,
  },
  typeText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  statLabel: {
    flex: 1,
    fontSize: 14,
    color: Colors.textSecondary,
    fontWeight: "600",
  },
  statValue: {
    width: 40,
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: "600",
    textAlign: "right",
    marginRight: 12,
  },
  statBarContainer: {
    flex: 2,
    height: 6,
    backgroundColor: Colors.searchBackground,
    borderRadius: 3,
    overflow: "hidden",
  },
  statBarFill: {
    height: "100%",
    borderRadius: 3,
  },
});
