import { PageIntro, CTA } from "@/components/sections";
import { ProductCatalog } from "@/components/product-catalog";
export default function Products(){return <main><PageIntro eyebrow="Product catalogue" title="Target the pest. Choose the right tool." description="Explore ecological monitoring and control product categories. Exact product specifications, availability, compatibility and pricing are confirmed before order."/><section className="container py-14"><ProductCatalog/></section><CTA/></main>}
