/** Set NEXT_PUBLIC_SITE_URL in production (e.g. https://yourdomain.com) */

export const siteUrl =

  process.env.NEXT_PUBLIC_SITE_URL ?? "https://3K-catering.example";



export const site = {

  brand: "3K Caterings",

  tagline: "Chinese cuisine only. Fire-forward. Event-ready.",

  phoneDisplay: "+91 9943305857",

  phoneTel: "+919943305857",

  whatsappNumberE164: "919943305857",

  serviceArea: "Chennai • Tamil Nadu",

  cuisine: "Chinese Cuisine Catering",

  priceEnquiryPrefill:

    "Hi 3K Caterings! I’d like a price quote for Chinese catering. Event date: __/__/____. Guests: __. Location: __. Preferred items: __.",

};



export type MenuCategory = {

  id: string;

  title: string;

  blurb: string;

  items: {

    id: string;

    name: string;

    spice: "Mild" | "Medium" | "Hot";

    short: string;

    description: string;

    tags: string[];

  }[];

};



export const menu: MenuCategory[] = [

  {

    id: "noodles",

    title: "🍜 Noodles",

    blurb: "Fast wok, high heat, glossy strands—customizable per guest.",

    items: [

      {

        id: "veg-hakka-noodles",

        name: "Veg Hakka Noodles",

        spice: "Medium",

        short: "Smoky stir-fry noodles with vegetables and soy.",

        description:

          "Classic hakka-style toss with cabbage, carrots, capsicum, soy, and a whisper of vinegar for that street-style lift.",

        tags: ["veg", "live-counter", "wok-tossed"],

      },

      {

        id: "chicken-hakka-noodles",

        name: "Chicken Hakka Noodles",

        spice: "Medium",

        short: "Wok-fried noodles with tender chicken and crisp vegetables.",

        description:

          "Juicy chicken strips tossed on high heat with hakka noodles, soy, and fresh vegetables—a crowd favourite at live counters.",

        tags: ["non-veg", "live-counter", "wok-tossed"],

      },

      {

        id: "garlic-hakka-noodles",

        name: "Garlic Hakka Noodles",

        spice: "Medium",

        short: "Wok-fried noodles with garlic and vegetables.",

        description:

          "Hakka noodles tossed on high heat with aromatic garlic, mixed vegetables, soy, and a touch of vinegar.",

        tags: ["non-veg", "live-counter", "wok-tossed"],

      },

      {

        id: "schezwan-noodles",

        name: "Schezwan Noodles",

        spice: "Hot",

        short: "Chilli-forward noodles with a deep roasted garlic kick.",

        description:

          "Schezwan sauce with red chilli, garlic, and a touch of sweetness to keep the heat balanced—best paired with gravies.",

        tags: ["veg", "spicy", "indo-chinese"],

      },

      {

        id: "burnt-garlic-noodles",

        name: "Burnt Garlic Noodles",

        spice: "Medium",

        short: "Toasty garlic chips and aromatic oil over wok noodles.",

        description:

          "Slow-fried garlic chips and burnt-garlic oil bring deep aroma without overwhelming spice—premium buffet staple.",

        tags: ["veg", "premium", "aromatic"],

      },

      {

        id: "singapore-noodles",

        name: "Singapore Noodles",

        spice: "Medium",

        short: "Curry-spiced thin noodles with vegetables and a wok char.",

        description:

          "Fragrant curry powder, turmeric, and soy tossed with thin noodles and crisp vegetables—a colourful buffet favourite.",

        tags: ["veg", "aromatic", "indo-chinese"],

      },

    ],

  },

  {

    id: "rice",

    title: "🍚 Rice",

    blurb: "Fluffy grains, bold tosses—holds beautifully for service.",

    items: [

      {

        id: "veg-fried-rice",

        name: "Veg Fried Rice",

        spice: "Mild",

        short: "Classic fried rice with vegetables and soy seasoning.",

        description:

          "Steamed rice stir-fried on high heat with vegetables, soy, and scallions—clean flavor that pairs with anything.",

        tags: ["veg", "buffet", "family"],

      },

      {

        id: "chicken-fried-rice",

        name: "Chicken Fried Rice",

        spice: "Medium",

        short: "Wok-fried rice with chicken, egg, and vegetables.",

        description:

          "Fragrant rice tossed with tender chicken, scrambled egg, and mixed vegetables—a reliable favourite for large gatherings.",

        tags: ["non-veg", "buffet", "crowd-favorite"],

      },

      {

        id: "egg-fried-rice",

        name: "Egg Fried Rice",

        spice: "Mild",

        short: "Classic fried rice with scrambled egg and vegetables.",

        description:

          "Steamed rice stir-fried on high heat with fluffy egg, mixed vegetables, soy, and scallions—a clean, comforting staple.",

        tags: ["non-veg", "buffet", "family"],

      },

      {

        id: "schezwan-fried-rice",

        name: "Schezwan Fried Rice",

        spice: "Hot",

        short: "Fiery red chilli-garlic rice with a street-style punch.",

        description:

          "Schezwan sauce folded into wok-fried rice for a spicy, slightly smoky finish. A top pick for corporate events.",

        tags: ["veg", "spicy", "crowd-favorite"],

      },

      {

        id: "burnt-garlic-fried-rice",

        name: "Burnt Garlic Fried Rice",

        spice: "Medium",

        short: "Toasty garlic chips and aromatic oil over wok rice.",

        description:

          "Slow-fried garlic chips, burnt-garlic oil, and scallions bring aroma without overwhelming spice—premium buffet staple.",

        tags: ["veg", "premium", "aromatic"],

      },

      {

        id: "triple-schezwan-rice",

        name: "Triple Schezwan Rice",

        spice: "Hot",

        short: "Three-layer Schezwan rice with bold chilli depth.",

        description:

          "A layered Schezwan rice with three levels of spice and texture—built for guests who love serious heat.",

        tags: ["veg", "signature", "schezwan"],

      },

    ],

  },

  {

    id: "rotis-breads",

    title: "🫓 Rotis & Breads",

    blurb: "Fresh from the tandoor—soft, buttery, and perfect with gravies.",

    items: [

      {

        id: "roomali-roti",

        name: "Roomali Roti",

        spice: "Mild",

        short: "Paper-thin roti folded soft from the tandoor.",

        description:

          "Delicate, hand-stretched roti baked until lightly charred—soft, foldable, and perfect for scooping gravies.",

        tags: ["veg", "bread", "tandoor"],

      },

      {

        id: "butter-naan",

        name: "Butter Naan",

        spice: "Mild",

        short: "Soft leavened bread brushed with melted butter.",

        description:

          "Pillow-soft naan baked in the tandoor and finished with a generous brush of butter—ideal with any gravy.",

        tags: ["veg", "bread", "tandoor"],

      },

      {

        id: "garlic-naan",

        name: "Garlic Naan",

        spice: "Mild",

        short: "Buttery naan topped with roasted garlic and herbs.",

        description:

          "Classic naan loaded with minced garlic, coriander, and butter for an aromatic side that pairs with bold sauces.",

        tags: ["veg", "bread", "aromatic"],

      },

      {

        id: "tandoori-roti",

        name: "Tandoori Roti",

        spice: "Mild",

        short: "Whole-wheat roti with a light char from the tandoor.",

        description:

          "Wholesome whole-wheat roti baked at high heat for a subtle smokiness—great with gravies and dry starters.",

        tags: ["veg", "bread", "whole-wheat"],

      },

      {

        id: "butter-roti",

        name: "Butter Roti",

        spice: "Mild",

        short: "Soft roti finished with a light brush of butter.",

        description:

          "Thin, soft roti with a gentle butter finish—simple, comforting, and perfect alongside any Chinese main.",

        tags: ["veg", "bread", "classic"],

      },

      {

        id: "lachha-paratha",

        name: "Lachha Paratha",

        spice: "Mild",

        short: "Flaky layered paratha with a light butter finish.",

        description:

          "Crisp, flaky layers of whole-wheat paratha finished with butter—a rich side for gravies and dry starters.",

        tags: ["veg", "bread", "layered"],

      },

    ],

  },

  {

    id: "veg-starters",

    title: "🥟 Veg Starters",

    blurb: "Crunch, glaze, and that first-hit aroma—built for big crowds.",

    items: [

      {

        id: "veg-spring-roll",

        name: "Veg Spring Roll",

        spice: "Mild",

        short: "Crisp rolls stuffed with seasoned vegetables.",

        description:

          "Golden-fried spring rolls with a crunchy shell and a savoury vegetable filling—light, snackable, and always popular.",

        tags: ["veg", "crispy", "starter"],

      },

      {

        id: "gobi-manchurian",

        name: "Gobi Manchurian",

        spice: "Medium",

        short: "Crisp cauliflower in a tangy Indo-Chinese sauce.",

        description:

          "Batter-fried cauliflower tossed in a glossy Manchurian sauce with garlic, soy, and spring onion—a classic party pick.",

        tags: ["veg", "indo-chinese", "crowd-favorite"],

      },

      {

        id: "chilli-paneer",

        name: "Chilli Paneer",

        spice: "Hot",

        short: "Crisp paneer cubes in a fiery chilli-garlic toss.",

        description:

          "Golden paneer wok-tossed with capsicum, onion, and a bold chilli sauce—sweet-heat with a satisfying crunch.",

        tags: ["veg", "spicy", "party-special"],

      },

      {

        id: "mushroom-chilli",

        name: "Mushroom Chilli",

        spice: "Hot",

        short: "Button mushrooms in a glossy chilli-garlic sauce.",

        description:

          "Juicy mushrooms wok-tossed with capsicum, onion, and a fiery chilli sauce—earthy, spicy, and crowd-pleasing.",

        tags: ["veg", "spicy", "starter"],

      },

      {

        id: "baby-corn-manchurian-starter",

        name: "Baby Corn Manchurian",

        spice: "Medium",

        short: "Crisp baby corn in a tangy Manchurian glaze.",

        description:

          "Golden baby corn tossed in a dark soy-chilli Manchurian sauce—crunchy texture with a savoury, tangy finish.",

        tags: ["veg", "indo-chinese", "crispy"],

      },

      {

        id: "honey-chilli-potato",

        name: "Honey Chilli Potato",

        spice: "Medium",

        short: "Crisp potato wedges in a sweet-spicy honey-chilli glaze.",

        description:

          "Golden-fried potato tossed in honey, chilli, and sesame—a sticky, addictive starter that disappears fast.",

        tags: ["veg", "crispy", "crowd-favorite"],

      },

    ],

  },

  {

    id: "non-veg-starters",

    title: "🍗 Non-Veg Starters",

    blurb: "Bold flavours and wok-charred protein—starters that disappear fast.",

    items: [

      {

        id: "chicken-manchurian",

        name: "Chicken Manchurian",

        spice: "Medium",

        short: "Crisp chicken bites in a tangy Manchurian glaze.",

        description:

          "Batter-fried chicken tossed in a dark soy-chilli Manchurian sauce—crunchy outside, juicy inside.",

        tags: ["non-veg", "indo-chinese", "party-special"],

      },

      {

        id: "chilli-chicken",

        name: "Chilli Chicken",

        spice: "Hot",

        short: "Tender chicken in a glossy chilli-garlic sauce.",

        description:

          "Juicy chicken tossed with capsicum, onion, and a fiery chilli sauce—sweet-heat balance that keeps guests coming back.",

        tags: ["non-veg", "spicy", "crowd-favorite"],

      },

      {

        id: "dragon-chicken",

        name: "Dragon Chicken",

        spice: "Hot",

        short: "Charred peppers and chicken in a bold dragon sauce.",

        description:

          "Smoky capsicum, onions, and crisp chicken in a sweet-heat dragon sauce with a roasted chilli backbone.",

        tags: ["non-veg", "spicy", "signature"],

      },

      {

        id: "chicken-lollipop",

        name: "Chicken Lollipop",

        spice: "Medium",

        short: "Frenched drumettes fried crisp with spicy seasoning.",

        description:

          "Chicken drumettes shaped and deep-fried until golden, finished with a spicy Indo-Chinese glaze—perfect finger food.",

        tags: ["non-veg", "crispy", "starter"],

      },

      {

        id: "crispy-chicken",

        name: "Crispy Chicken",

        spice: "Medium",

        short: "Golden-fried chicken with a crisp Indo-Chinese coating.",

        description:

          "Juicy chicken pieces batter-fried until golden and finished with a light spicy seasoning—perfect finger food.",

        tags: ["non-veg", "crispy", "starter"],

      },

      {

        id: "chilli-fish",

        name: "Chilli Fish",

        spice: "Hot",

        short: "Crisp fish in a glossy chilli-garlic sauce.",

        description:

          "Golden fish fillets wok-tossed with capsicum, onion, and a fiery chilli sauce—sweet-heat with a seafood twist.",

        tags: ["non-veg", "seafood", "spicy"],

      },

    ],

  },

  {

    id: "veg-tikka",

    title: "🍢 Veg Tikka",

    blurb: "Charred from the tandoor—smoky, marinated, and event-ready.",

    items: [

      {

        id: "paneer-tikka",

        name: "Paneer Tikka",

        spice: "Medium",

        short: "Marinated paneer cubes grilled with capsicum and onion.",

        description:

          "Cottage cheese cubes marinated in yogurt and spices, skewered with peppers and onions, and grilled until smoky and charred.",

        tags: ["veg", "tandoor", "live-counter"],

      },

      {

        id: "achari-paneer-tikka",

        name: "Achari Paneer Tikka",

        spice: "Medium",

        short: "Paneer in a tangy pickle-spice marinade, tandoor grilled.",

        description:

          "Paneer marinated in achari masala with mustard, fennel, and tangy pickle notes—bold flavour with a smoky finish.",

        tags: ["veg", "tandoor", "aromatic"],

      },

      {

        id: "malai-paneer-tikka",

        name: "Malai Paneer Tikka",

        spice: "Mild",

        short: "Creamy, mild paneer tikka with a rich malai marinade.",

        description:

          "Soft paneer in a creamy cashew and cream marinade, grilled until golden—mild, luxurious, and crowd-friendly.",

        tags: ["veg", "tandoor", "premium"],

      },

      {

        id: "hariyali-paneer-tikka",

        name: "Hariyali Paneer Tikka",

        spice: "Mild",

        short: "Green herb-marinated paneer with coriander and mint.",

        description:

          "Paneer coated in a fresh hariyali marinade of coriander, mint, and green chilli—vibrant, aromatic, and lightly charred.",

        tags: ["veg", "tandoor", "herbs"],

      },

      {

        id: "mushroom-tikka",

        name: "Mushroom Tikka",

        spice: "Medium",

        short: "Juicy mushrooms marinated and grilled on skewers.",

        description:

          "Button mushrooms marinated in spiced yogurt and grilled until tender with a light char—earthy and flavourful.",

        tags: ["veg", "tandoor", "starter"],

      },

      {

        id: "veg-seekh-kebab",

        name: "Veg Seekh Kebab",

        spice: "Medium",

        short: "Minced vegetable kebabs on skewers, tandoor roasted.",

        description:

          "Seasoned minced vegetables shaped on skewers and roasted in the tandoor—crisp outside, soft inside.",

        tags: ["veg", "tandoor", "kebab"],

      },

    ],

  },

  {

    id: "non-veg-tikka",

    title: "🍗 Non-Veg Tikka",

    blurb: "Juicy, flame-kissed chicken—perfect for live tandoor counters.",

    items: [

      {

        id: "chicken-tikka",

        name: "Chicken Tikka",

        spice: "Medium",

        short: "Classic yogurt-marinated chicken grilled on skewers.",

        description:

          "Boneless chicken marinated in yogurt, ginger-garlic, and spices, then grilled until smoky and juicy—a tandoor classic.",

        tags: ["non-veg", "tandoor", "crowd-favorite"],

      },

      {

        id: "malai-chicken-tikka",

        name: "Malai Chicken Tikka",

        spice: "Mild",

        short: "Creamy malai-marinated chicken with a mild, rich finish.",

        description:

          "Tender chicken in a cashew-cream marinade, grilled until golden—smooth, mild, and premium for large events.",

        tags: ["non-veg", "tandoor", "premium"],

      },

      {

        id: "hariyali-chicken-tikka",

        name: "Hariyali Chicken Tikka",

        spice: "Mild",

        short: "Green herb-marinated chicken with coriander and mint.",

        description:

          "Chicken coated in a fresh hariyali marinade, skewered and grilled—vibrant colour, aromatic herbs, light char.",

        tags: ["non-veg", "tandoor", "herbs"],

      },

      {

        id: "achari-chicken-tikka",

        name: "Achari Chicken Tikka",

        spice: "Medium",

        short: "Chicken in a tangy pickle-spice marinade, tandoor grilled.",

        description:

          "Juicy chicken marinated in achari masala with mustard and fennel—tangy, bold, and smoky from the tandoor.",

        tags: ["non-veg", "tandoor", "aromatic"],

      },

      {

        id: "tangdi-kebab",

        name: "Tangdi Kebab",

        spice: "Medium",

        short: "Marinated chicken drumsticks roasted until crisp and juicy.",

        description:

          "Chicken drumsticks marinated in spiced yogurt and roasted in the tandoor—crisp skin, tender meat, finger-food favourite.",

        tags: ["non-veg", "tandoor", "kebab"],

      },

      {

        id: "chicken-seekh-kebab",

        name: "Chicken Seekh Kebab",

        spice: "Medium",

        short: "Minced chicken kebabs on skewers, tandoor roasted.",

        description:

          "Seasoned minced chicken shaped on skewers and flame-roasted until charred outside and juicy inside.",

        tags: ["non-veg", "tandoor", "kebab"],

      },

    ],

  },

  {

    id: "seafood-tikka",

    title: "🦐 Seafood Tikka",

    blurb: "Fresh catch from the tandoor—smoky seafood for premium spreads.",

    items: [

      {

        id: "fish-tikka",

        name: "Fish Tikka",

        spice: "Medium",

        short: "Marinated fish fillets grilled with a light char.",

        description:

          "Fish cubes marinated in yogurt and spices, skewered and grilled until flaky inside with a smoky tandoor crust.",

        tags: ["non-veg", "seafood", "tandoor"],

      },

      {

        id: "tandoori-fish-tikka",

        name: "Tandoori Fish Tikka",

        spice: "Medium",

        short: "Classic tandoori-spiced fish grilled on skewers.",

        description:

          "Fish fillets in a bold tandoori marinade of Kashmiri chilli and yogurt—vibrant colour and deep smoky flavour.",

        tags: ["non-veg", "seafood", "tandoor"],

      },

      {

        id: "achari-fish-tikka",

        name: "Achari Fish Tikka",

        spice: "Medium",

        short: "Fish in a tangy pickle-spice marinade, tandoor grilled.",

        description:

          "Flaky fish marinated in achari masala and grilled until charred—tangy, aromatic, and perfect for seafood lovers.",

        tags: ["non-veg", "seafood", "aromatic"],

      },

      {

        id: "malai-fish-tikka",

        name: "Malai Fish Tikka",

        spice: "Mild",

        short: "Creamy malai-marinated fish with a mild, rich finish.",

        description:

          "Delicate fish in a cashew-cream marinade, grilled until golden—mild, buttery, and elegant for events.",

        tags: ["non-veg", "seafood", "premium"],

      },

      {

        id: "prawn-tikka",

        name: "Prawn Tikka",

        spice: "Medium",

        short: "Juicy prawns marinated and grilled on skewers.",

        description:

          "Plump prawns marinated in spiced yogurt and grilled until lightly charred—succulent, smoky, and premium.",

        tags: ["non-veg", "seafood", "tandoor"],

      },

      {

        id: "tandoori-prawns",

        name: "Tandoori Prawns",

        spice: "Medium",

        short: "Classic tandoori-spiced prawns from the live grill.",

        description:

          "Fresh prawns in a vibrant tandoori marinade, roasted until pink and smoky—a showpiece for seafood counters.",

        tags: ["non-veg", "seafood", "live-counter"],

      },

    ],

  },

  {

    id: "soups",

    title: "🥣 Soups",

    blurb: "Warm, comforting bowls to welcome guests or reset the palate.",

    items: [

      {

        id: "sweet-corn-veg-soup",

        name: "Sweet Corn Veg Soup",

        spice: "Mild",

        short: "Silky sweet corn soup with vegetables.",

        description:

          "Creamy sweet corn base with vegetables, white pepper, and a clean finish—excellent as a welcome starter.",

        tags: ["veg", "starter", "comfort"],

      },

      {

        id: "sweet-corn-chicken-soup",

        name: "Sweet Corn Chicken Soup",

        spice: "Mild",

        short: "Creamy corn soup with tender chicken.",

        description:

          "Silky sweet corn base with shredded chicken and vegetables—a comforting opener for any event.",

        tags: ["non-veg", "starter", "comfort"],

      },

      {

        id: "hot-sour-veg-soup",

        name: "Hot & Sour Veg Soup",

        spice: "Hot",

        short: "Tangy vinegar bite with chilli heat and vegetable crunch.",

        description:

          "A bold hot-sour balance: chilli, vinegar, soy, and vegetables for a warming first course.",

        tags: ["veg", "spicy", "starter"],

      },

      {

        id: "hot-sour-chicken-soup",

        name: "Hot & Sour Chicken Soup",

        spice: "Hot",

        short: "Tangy vinegar bite with chilli heat and tender chicken.",

        description:

          "A bold hot-sour balance with shredded chicken, chilli, vinegar, soy, and vegetables for a warming first course.",

        tags: ["non-veg", "spicy", "starter"],

      },

      {

        id: "veg-manchow-soup",

        name: "Veg Manchow Soup",

        spice: "Medium",

        short: "Spicy vegetable soup topped with crispy noodles.",

        description:

          "A hearty Manchow broth with mixed vegetables and a crown of fried noodles—bold and satisfying.",

        tags: ["veg", "starter", "noodles"],

      },

      {

        id: "chicken-manchow-soup",

        name: "Chicken Manchow Soup",

        spice: "Medium",

        short: "Spicy chicken soup topped with crispy noodles.",

        description:

          "A hearty Manchow broth with chicken, vegetables, and a crown of fried noodles—bold and satisfying.",

        tags: ["non-veg", "starter", "noodles"],

      },

    ],

  },

  {

    id: "signature-chinese-specials",

    title: "🌶️ Signature Chinese Specials",

    blurb: "House favourites and show-stoppers for premium events.",

    items: [

      {

        id: "triple-schezwan-rice",

        name: "Triple Schezwan Rice",

        spice: "Hot",

        short: "Three-layer Schezwan rice with bold chilli depth.",

        description:

          "A layered Schezwan rice with three levels of spice and texture—our signature showpiece for large gatherings.",

        tags: ["veg", "signature", "schezwan"],

      },

      {

        id: "triple-schezwan-noodles",

        name: "Triple Schezwan Noodles",

        spice: "Hot",

        short: "Three-layer Schezwan noodles with fiery wok toss.",

        description:

          "Glossy noodles built in three Schezwan layers for maximum heat and flavour—a live-counter favourite.",

        tags: ["veg", "signature", "live-counter"],

      },

      {

        id: "dragon-chicken-special",

        name: "Dragon Chicken",

        spice: "Hot",

        short: "Charred peppers and chicken in a bold dragon sauce.",

        description:

          "Smoky capsicum, onions, and crisp chicken in a sweet-heat dragon sauce—our signature non-veg special.",

        tags: ["non-veg", "signature", "spicy"],

      },

      {

        id: "dragon-paneer",

        name: "Dragon Paneer",

        spice: "Hot",

        short: "Charred peppers and paneer in a bold dragon sauce.",

        description:

          "Smoky capsicum, onions, and crisp paneer in a sweet-heat dragon sauce—our signature vegetarian special.",

        tags: ["veg", "signature", "spicy"],

      },

      {

        id: "burnt-garlic-rice-special",

        name: "Burnt Garlic Rice",

        spice: "Medium",

        short: "Toasty garlic chips and aromatic oil over wok rice.",

        description:

          "Slow-fried garlic chips and burnt-garlic oil over fragrant rice—a premium aromatic special for any spread.",

        tags: ["veg", "signature", "aromatic"],

      },

      {

        id: "burnt-garlic-noodles-special",

        name: "Burnt Garlic Noodles",

        spice: "Medium",

        short: "Toasty garlic chips and aromatic oil over wok noodles.",

        description:

          "Slow-fried garlic chips and burnt-garlic oil over glossy wok noodles—a premium aromatic showpiece.",

        tags: ["veg", "signature", "aromatic"],

      },

    ],

  },

];



export const testimonials = [

  {

    name: "Nithya S.",

    role: "Engagement Catering",

    quote:

      "The live noodles counter was a show-stopper. Fast service, clean flavors, and the spice levels were perfectly managed for all guests.",

  },

  {

    name: "Arun K.",

    role: "Corporate Lunch",

    quote:

      "Professional team and consistent taste across large batches. Burnt garlic rice + Manchurian gravy was the highlight.",

  },

  {

    name: "Meera R.",

    role: "House Party",

    quote:

      "Loved the fiery theme and the food matched it—crispy chilli babycorn was gone in minutes. WhatsApp enquiry was super quick.",

  },

];


