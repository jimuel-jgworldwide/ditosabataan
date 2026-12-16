export const towns = [
  { name: "Abucay", district: 1, slug: "abucay" },
  { name: "Hermosa", district: 1, slug: "hermosa" },
  { name: "Orani", district: 1, slug: "orani" },
  { name: "Samal", district: 1, slug: "samal" },
  { name: "Balanga City", district: 2, slug: "balanga-city" },
  { name: "Limay", district: 2, slug: "limay" },
  { name: "Orion", district: 2, slug: "orion" },
  { name: "Pilar", district: 2, slug: "pilar" },
  { name: "Bagac", district: 3, slug: "bagac" },
  { name: "Dinalupihan", district: 3, slug: "dinalupihan" },
  { name: "Mariveles", district: 3, slug: "mariveles" },
  { name: "Morong", district: 3, slug: "morong" },
] as const;

export const districts = [
  { number: 1, title: "The Heritage & Highland Retreat", summary: "Historic towns, slow weekends, and mountain escapes across northern Bataan." },
  { number: 2, title: "The Heart of History & Urban Life", summary: "A lively meeting point for heritage landmarks, local food, and city discoveries." },
  { number: 3, title: "The Coastal Playground", summary: "Coastal drives, sea views, and outdoor adventures along the peninsula." },
] as const;

export const churches = [
  { name: "St. Dominic de Guzman Parish Church", town: "Abucay", slug: "st-dominic-de-guzman" },
  { name: "St. Peter of Verona Parish", town: "Hermosa", slug: "st-peter-of-verona" },
  { name: "Minor Basilica of Our Lady of Orani", town: "Orani", slug: "our-lady-of-orani" },
  { name: "St. Catherine of Siena Parish", town: "Samal", slug: "st-catherine-of-siena" },
  { name: "St. Joseph Cathedral", town: "Balanga City", slug: "st-joseph-cathedral" },
  { name: "St. Francis of Assisi Parish", town: "Limay", slug: "st-francis-of-assisi" },
  { name: "St. Michael the Archangel", town: "Orion", slug: "st-michael-the-archangel" },
  { name: "Our Lady of the Pillar Parish", town: "Pilar", slug: "our-lady-of-the-pillar" },
  { name: "St. Catherine of Alexandria Shrine", town: "Bagac", slug: "st-catherine-of-alexandria" },
  { name: "St. John the Baptist Parish", town: "Dinalupihan", slug: "st-john-the-baptist" },
  { name: "St. Nicholas of Tolentine Shrine", town: "Mariveles", slug: "st-nicholas-of-tolentine" },
  { name: "Our Lady of the Pillar Parish, Morong", town: "Morong", slug: "our-lady-of-the-pillar-morong" },
] as const;

export const stories = [
  { title: "Buhay. Sarap. Tara: A New Chapter", slug: "a-new-chapter", category: "Community" },
  { title: "Which Bataan Town Fits Your Personality?", slug: "find-your-bataan-town", category: "Explore" },
  { title: "Meet the People Behind Local Favorites", slug: "local-favorites", category: "Buhay" },
  { title: "A Weekend Made for Bataan", slug: "weekend-in-bataan", category: "Tara" },
] as const;

export const places = [
  { name: "Saverde", category: "Sarap", town: "Abucay", slug: "saverde" },
  { name: "Dumangan", category: "Sarap", town: "Abucay", slug: "dumangan" },
  { name: "Kwentong Dahon", category: "Sarap", town: "Abucay", slug: "kwentong-dahon" },
  { name: "Rami Japanese Ramen", category: "Sarap", town: "Abucay", slug: "rami-japanese-ramen" },
] as const;
