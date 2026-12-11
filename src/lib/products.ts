export type Product = {
  id: string; name: string; category: "fruit-fly" | "moth" | "cockroach" | "general";
  target: string; description: string; format: string; price: string;
  note?: string;
};

export const products: Product[] = [
  { id: "mcphail-fruit-fly", name: "McPhail Fruit Fly Trap", category: "fruit-fly", target: "Fruit flies", description: "A monitoring and trapping option for fruit-fly pressure in orchards and backyard fruit trees.", format: "Outdoor trap · lure availability to confirm", price: "Request a quote", note: "Confirm lure compatibility and replacement schedule before ordering." },
  { id: "outdoor-fruit-fly", name: "Outdoor Fruit Fly Trap", category: "fruit-fly", target: "Fruit flies", description: "Designed for outdoor monitoring around fruit crops, gardens and growing areas.", format: "Outdoor trap", price: "Request a quote" },
  { id: "clothes-moth", name: "Clothes Moth Lure & Trap", category: "moth", target: "Clothes moths", description: "Species-specific pheromone monitoring to help identify moth activity in storage spaces.", format: "Lure / trap system", price: "Request a quote" },
  { id: "fall-armyworm", name: "Fall Armyworm Monitoring Trap", category: "moth", target: "Fall armyworm", description: "Pheromone-based monitoring support for growers tracking fall armyworm activity.", format: "Trap + species-specific lure", price: "Request a quote" },
  { id: "diamondback", name: "Diamondback Moth Trap", category: "moth", target: "Diamondback moth", description: "Monitoring option for brassica growers watching for diamondback moth activity.", format: "Trap + species-specific lure", price: "Request a quote" },
  { id: "bollworm", name: "Cotton Bollworm Trap", category: "moth", target: "Cotton bollworm / related target species", description: "Species-specific monitoring system. Confirm the exact target species and lure before purchase.", format: "Trap + species-specific lure", price: "Request a quote" },
  { id: "cockroach", name: "Cockroach Monitoring & Control", category: "cockroach", target: "Cockroaches", description: "A product inquiry option for lower-chemical monitoring and control approaches. Product method varies by model.", format: "Trap / monitoring product", price: "Request a quote", note: "Ask for the exact product specification and intended use." },
  { id: "yellow-sticky", name: "Yellow Sticky Traps", category: "general", target: "Flying and crawling plant pests", description: "Visual monitoring cards for common flying plant pests in greenhouses, gardens and growing spaces.", format: "Yellow adhesive card", price: "Request a quote" },
  { id: "flower-sticky", name: "Flower-Shaped Sticky Traps", category: "general", target: "Flying plant pests", description: "Flower-shaped sticky monitoring traps for garden and protected-crop use.", format: "Flower-shaped adhesive trap", price: "Request a quote" },
  { id: "mating-disruption", name: "Mating Disruption Dispensers", category: "moth", target: "Selected moth species", description: "Species-specific dispensers designed to disrupt pest mating behaviour when deployed correctly across a suitable area.", format: "Dispenser system", price: "Request a quote", note: "Requires target pest, crop, acreage and timing assessment." },
  { id: "bio-regulator", name: "Biological Plant Growth Regulators", category: "general", target: "Crop growth management", description: "Specialty biological plant growth products sourced on request. Product registration and approved-use details must be confirmed.", format: "Specialty product", price: "Request a quote" }
];

export const categories = [
  { value: "all", label: "All products" },
  { value: "fruit-fly", label: "Fruit fly" },
  { value: "moth", label: "Moths" },
  { value: "cockroach", label: "Cockroach" },
  { value: "general", label: "General monitoring" }
] as const;
