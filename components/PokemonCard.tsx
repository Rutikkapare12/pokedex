import { Image } from "expo-image";
import { Link } from "expo-router";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Colors } from "../constants/Colors";
import { AppPokemon } from "../types/pokemon";

const { width } = Dimensions.get("window");

const HORIZONTAL_PADDING = 24;
const CARD_MARGIN = 8;
const NUM_COLUMNS = 2;

const availableWidth = width - HORIZONTAL_PADDING * 2 - CARD_MARGIN * 2;
const CARD_WIDTH = availableWidth / NUM_COLUMNS;

interface PokemonCardProps {
  pokemon: AppPokemon;
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <Link href={`/pokemon/${pokemon.id}`} asChild>
      <TouchableOpacity style={[styles.card]}>
        <View
          style={[styles.imageContainer, { backgroundColor: pokemon.color }]}
        >
          <Image
            source={pokemon.image}
            style={styles.cardImage}
            contentFit="contain"
            transition={200}
          />
          <Text style={styles.cardName}>{pokemon.name}</Text>
          <Text style={styles.cardNumber}>{pokemon.number}</Text>
        </View>
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    borderRadius: 20,
    padding: 16,
    margin: CARD_MARGIN,
    alignItems: "center",
    backgroundColor: "#fff", // White card background
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  imageContainer: {
    width: CARD_WIDTH * 1,
    height: CARD_WIDTH * 1.2,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
    marginInline: 10,
  },
  cardImage: {
    width: "80%",
    height: "80%",
  },
  cardName: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: 2,
    textAlign: "center",
  },
  cardNumber: {
    fontSize: 14,
    fontWeight: "700",
    color: Colors.textSecondary,
    textAlign: "center",
    marginBottom: 8,
    fontFamily: "Roboto",
  },
});
