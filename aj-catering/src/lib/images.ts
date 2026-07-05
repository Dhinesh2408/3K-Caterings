/** Encode public/ filenames (spaces, caps) for use in src/href */
export function publicImage(filename: string) {
  return `/${encodeURIComponent(filename)}`;
}

/** Cache-busted URLs for menu photos that get replaced in /public */
const MENU_IMAGE_VERSION = "3";

function menuImage(filename: string) {
  return `${publicImage(filename)}?v=${MENU_IMAGE_VERSION}`;
}

export const heroImage = publicImage("Hero image.jpg");
export const logoImage = `${publicImage("3K.png")}?v=5`;

export const menuImages: Record<string, string> = {
  // Noodles
  "veg-hakka-noodles": menuImage("veg hakka noodles.jpg"),
  "chicken-hakka-noodles": menuImage("chicken hakka noodles.jpg"),
  "garlic-hakka-noodles": menuImage("Garlic Noodles.jpg"),
  "schezwan-noodles": menuImage("schezwan noodles.jpg"),
  "burnt-garlic-noodles": menuImage("chilli garlic noodles.jpg"),
  "singapore-noodles": menuImage("Singapore Noodles.jpg"),

  // Rice
  "veg-fried-rice": menuImage("Veg Fried Rice.jpg"),
  "chicken-fried-rice": menuImage("chicken fried rice.jpg"),
  "egg-fried-rice": menuImage("Egg Fried Rice.jpg"),
  "schezwan-fried-rice": menuImage("Schezwan Fried Rice.jpg"),
  "burnt-garlic-fried-rice": menuImage("Burnt garlic Fried Rice.jpg"),
  "triple-schezwan-rice": menuImage("Triple Schezwan Rice.jpg"),

  // Rotis & Breads
  "roomali-roti": menuImage("Rumali Roti.jpg"),
  "butter-naan": menuImage("butter naan.jpg"),
  "garlic-naan": menuImage("Garlic Naan.jpg"),
  "tandoori-roti": menuImage("Tandoori roti.jpg"),
  "butter-roti": menuImage("butter roti.jpg"),
  "lachha-paratha": menuImage("Lachha Paratha.jpg"),

  // Veg Starters
  "veg-spring-roll": menuImage("veg spring roll.jpg"),
  "gobi-manchurian": menuImage("Gobi manchurian.jpg"),
  "chilli-paneer": menuImage("chilli panneer.jpg"),
  "mushroom-chilli": menuImage("mushroom salt and pepper.jpg"),
  "baby-corn-manchurian-starter": menuImage("babycorn manchurian.jpg"),
  "honey-chilli-potato": menuImage("Honey Chilli Potatoes.jpg"),

  // Non-Veg Starters
  "chicken-manchurian": menuImage("chicken manchrian.jpg"),
  "chilli-chicken": menuImage("chilli chicken.jpg"),
  "dragon-chicken": menuImage("Dragon Chicken.jpg"),
  "chicken-lollipop": menuImage("Chicken Lollipops.jpg"),
  "crispy-chicken": menuImage("Crispy Chicken.jpg"),
  "chilli-fish": menuImage("chilli fish.jpg"),

  // Veg Tikka
  "paneer-tikka": menuImage("Paneer Tikka.jpg"),
  "achari-paneer-tikka": menuImage("achari panneer tikka.jpg"),
  "malai-paneer-tikka": menuImage("Malai Paneer Tikka.jpg"),
  "hariyali-paneer-tikka": menuImage("Hariyali Paneer Tikka.jpg"),
  "mushroom-tikka": menuImage("Mushroom Tikka.jpg"),
  "veg-seekh-kebab": menuImage("veg Seekh Kebabs.jpg"),

  // Non-Veg Tikka
  "chicken-tikka": menuImage("chicken tikka.jpg"),
  "malai-chicken-tikka": menuImage("Malai Chicken tikka.jpg"),
  "hariyali-chicken-tikka": menuImage("Hariyali Chicken Tikka.jpg"),
  "achari-chicken-tikka": menuImage("Achari Chicken Tikka.jpg"),
  "tangdi-kebab": menuImage("Tangdi chicken Kebab.jpg"),
  "chicken-seekh-kebab": menuImage("chicken Seekh Kebab.jpg"),

  // Seafood Tikka
  "fish-tikka": menuImage("fish tikka.jpg"),
  "tandoori-fish-tikka": menuImage("tandoori fish tikka.jpg"),
  "achari-fish-tikka": menuImage("achari fish tikka.jpg"),
  "malai-fish-tikka": menuImage("malai fish tikka.jpg"),
  "prawn-tikka": menuImage("prawn tikka.jpg"),
  "tandoori-prawns": menuImage("tandoori prawns.jpg"),

  // Soups
  "sweet-corn-veg-soup": menuImage("sweet corn veg soup.jpg"),
  "sweet-corn-chicken-soup": menuImage("sweet corn chicken soup.jpg"),
  "hot-sour-veg-soup": menuImage("hot and sour veg soup.jpg"),
  "hot-sour-chicken-soup": menuImage("hot and sour chicken soup.jpg"),
  "veg-manchow-soup": menuImage("veg manchow soup.jpg"),
  "chicken-manchow-soup": menuImage("chicken manchow soup.jpg"),

  // Signature Chinese Specials
  "triple-schezwan-noodles": menuImage("schezwan noodles.jpg"),
  "dragon-chicken-special": menuImage("Dragon Chicken.jpg"),
  "dragon-paneer": menuImage("dragon panneer.jpg"),
  "burnt-garlic-rice-special": menuImage("Burnt garlic Fried Rice.jpg"),
  "burnt-garlic-noodles-special": menuImage("chilli garlic noodles.jpg"),
};
