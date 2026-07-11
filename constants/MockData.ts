import { Colors } from "./Colors";

export type Pokemon = {
  id: string;
  number: string;
  name: string;
  image: string;
  color: string;
  forms?: { image: string }[];
  description?: string;
};

export const POKEMON_DATA: Pokemon[] = [
  {
    id: "1",
    number: "001",
    name: "Bulbasaur",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png",
    color: Colors.cardGrass,
  },
  {
    id: "2",
    number: "002",
    name: "Ivysaur",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/2.png",
    color: Colors.cardGrass,
  },
  {
    id: "3",
    number: "003",
    name: "Venusaur",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png",
    color: Colors.cardGrass,
    forms: [
      { image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/3.png" },
      { image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10051.png" }, // Mega Venusaur
      { image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/3.png" }, // Shiny Venusaur
    ],
    description: "In order to support its flower, which has grown larger due to Mega Evolution, its back and legs have become stronger.",
  },
  {
    id: "4",
    number: "004",
    name: "Charmander",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/4.png",
    color: Colors.cardFire,
  },
  {
    id: "5",
    number: "005",
    name: "Charmeleon",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/5.png",
    color: Colors.cardFire,
  },
  {
    id: "6",
    number: "006",
    name: "Charizard",
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
    color: Colors.cardFire,
  },
];
