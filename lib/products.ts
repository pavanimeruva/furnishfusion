export type Category = 'Sofas' | 'Beds' | 'Chairs' | 'Tables' | 'Wardrobes'

export type Product = {
  id: string
  name: string
  category: Category
  price: number
  mrp: number
  rating: number
  reviews: number
  material: string
  colour: string
  dimensions: string
  description: string
  image: string
}

export const CATEGORIES: { name: Category; tagline: string; image: string }[] = [
  { name: 'Sofas', tagline: 'Sink-in comfort', image: unsplash('1583847268964-b28dc8f51f92') },
  { name: 'Beds', tagline: 'Restful retreats', image: unsplash('1617104678098-de229db51175') },
  { name: 'Chairs', tagline: 'Sit beautifully', image: unsplash('1592078615290-033ee584e267') },
  { name: 'Tables', tagline: 'Gather around', image: unsplash('1519710164239-da123dc03ef4') },
  { name: 'Wardrobes', tagline: 'Order, elegantly', image: unsplash('1594026112284-02bb6f3352fe') },
]

export const HERO_IMAGE = unsplash('1615529182904-14819c35db37', 1600)

export function unsplash(id: string, width = 800) {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=75&auto=format&fit=crop`
}

type Row = [
  name: string,
  price: number,
  mrp: number,
  rating: number,
  reviews: number,
  material: string,
  colour: string,
  dimensions: string,
  description: string,
  photoId: string,
]

const DATA: Record<Category, Row[]> = {
  Sofas: [
    ['Aria 3-Seater Sofa', 42999, 58999, 4.5, 812, 'Linen blend, sal wood frame', 'Powder Blue', '210 x 88 x 84 cm', 'A softly tailored three-seater with plush cushions and slim tapered legs, made for relaxed family evenings.', '1484101403633-562f891dc89a'],
    ['Monarch Channel-Tufted Sofa', 56999, 74999, 4.7, 403, 'Performance velvet', 'Ash Grey', '220 x 92 x 80 cm', 'Vertical channel tufting and a curved silhouette bring quiet drama to any living room.', '1491926626787-62db157af940'],
    ['Nilgiri Lounge Sofa', 38499, 49999, 4.4, 1120, 'Cotton weave, engineered wood', 'Slate Grey', '200 x 85 x 82 cm', 'A deep-seated everyday sofa with removable covers and generous arm rests.', '1493663284031-b7e3aefcae8e'],
    ['Ivory Leatherette Sofa', 47999, 62999, 4.3, 566, 'Premium leatherette', 'Ivory Cream', '205 x 90 x 86 cm', 'Easy-clean leatherette upholstery with pocket-spring seating for lasting support.', '1512212621149-107ffe572d2f'],
    ['Saddle Mid-Century Sofa', 68999, 89999, 4.8, 289, 'Top-grain leather, sheesham', 'Cognac Tan', '215 x 90 x 80 cm', 'Rich cognac leather on a solid sheesham base, inspired by classic mid-century lines.', '1540574163026-643ea20ade25'],
    ['Ember Leather Sofa', 64999, 82999, 4.6, 198, 'Semi-aniline leather', 'Burnt Orange', '198 x 92 x 78 cm', 'A low-slung statement sofa in warm burnt orange with a sleek metal base.', '1549187774-b4e9b0445b41'],
    ['Emerald Velvet Sofa', 52999, 69999, 4.7, 734, 'Velvet, mango wood legs', 'Emerald Green', '210 x 86 x 82 cm', 'Jewel-toned velvet, buttoned back cushions and turned wooden legs for a regal touch.', '1555041469-a586c61ea9bc'],
    ['Sunbeam Compact Sofa', 29999, 39999, 4.2, 951, 'Polyester blend', 'Mustard Yellow', '180 x 82 x 80 cm', 'A cheerful two-and-a-half seater sized perfectly for apartments and studio homes.', '1558211583-d26f610c1eb1'],
    ['Terracotta Cloud Sofa', 45999, 59999, 4.5, 342, 'Boucle-touch fabric', 'Rust', '200 x 95 x 78 cm', 'Cloud-soft seating in an earthy rust tone that pairs beautifully with warm woods.', '1567016432779-094069958ea5'],
    ['Haven Modular Sofa', 74999, 96999, 4.8, 176, 'Chenille, kiln-dried pine', 'Sand Beige', '240 x 98 x 76 cm', 'Our signature modular sofa with deep seats, rearrangeable to suit your space.', '1578500494198-246f612d3b3d'],
  ],
  Beds: [
    ['Regal Tufted King Bed', 72999, 94999, 4.8, 512, 'Velvet upholstery, solid wood', 'Champagne', '200 x 215 x 130 cm', 'A grand button-tufted headboard paired with a matching footboard bench for a luxurious suite.', '1505693416388-ac5ce068fe85'],
    ['Hampton Queen Bed', 38999, 51999, 4.4, 864, 'Engineered wood, fabric headboard', 'Dove Grey', '165 x 210 x 105 cm', 'Clean-lined queen bed with a cushioned headboard and under-bed clearance for storage.', '1522771739844-6a9f6d5f14af'],
    ['Kesar Platform Bed', 44999, 58999, 4.5, 427, 'Sheesham wood', 'Walnut Brown', '160 x 205 x 95 cm', 'A low platform bed in solid sheesham, styled here with matching upholstered ottomans.', '1540518614846-7eded433c457'],
    ['Midnight Panel Bed', 58999, 76999, 4.6, 238, 'Fluted MDF, oak veneer', 'Charcoal', '185 x 210 x 120 cm', 'A moody wall-panel style headboard with integrated side ledges for a hotel-like feel.', '1566665797739-1674de7a421a'],
    ['Pearl Wingback Bed', 49999, 64999, 4.7, 391, 'Linen-look fabric', 'Pearl White', '180 x 212 x 140 cm', 'A tall diamond-tufted headboard with gentle wings for a calm, elegant bedroom.', '1582582621959-48d27397dc69'],
    ['Serene Upholstered Bed', 41999, 54999, 4.5, 673, 'Cotton blend, pine frame', 'Ivory', '165 x 210 x 115 cm', 'Fully upholstered in soft ivory with a padded headboard that invites lazy mornings.', '1588046130717-0eb0c9a3ba15'],
    ['Heritage Teak Bed', 67999, 85999, 4.7, 204, 'Solid teak wood', 'Honey Teak', '185 x 215 x 125 cm', 'Hand-finished Burma teak with classic proportions, built to last generations.', '1590490360182-c33d57733427'],
    ['Nordic Storage Bed', 35999, 47999, 4.3, 1092, 'Engineered wood', 'Light Grey', '165 x 205 x 100 cm', 'Hydraulic lift-up storage hidden beneath a minimal Scandinavian silhouette.', '1595526114035-0d45ed16cfbf'],
    ['Cascade Channel Bed', 61999, 79999, 4.6, 318, 'Velvet, steel frame', 'Silver Grey', '190 x 215 x 135 cm', 'A sculptural channel-tufted headboard that becomes the centrepiece of your bedroom.', '1616594039964-ae9021a400a0'],
    ['Aurum Bench Bed', 54999, 71999, 4.5, 256, 'Fabric, gold-finish metal', 'Taupe', '180 x 210 x 118 cm', 'Paired with an end-of-bed bench detailed in soft gold for understated glamour.', '1617098900591-3f90928e8c54'],
  ],
  Chairs: [
    ['Dhruv Lounge Chair', 18999, 24999, 4.6, 412, 'Ash wood, linen seat', 'Natural Oak', '68 x 74 x 78 cm', 'A mid-century lounge chair with a floating seat and angled arms for easy reclining.', '1501045661006-fcebe0257c3f'],
    ['Halo Shell Armchair', 7999, 10999, 4.3, 1530, 'Polypropylene, beech legs', 'Snow White', '62 x 59 x 81 cm', 'An iconic moulded shell armchair that works in dining, study or reading corners.', '1505843490538-5133c6c7d0e1'],
    ['Gaon Ladder-Back Chair', 6499, 8499, 4.4, 688, 'Solid mango wood', 'Golden Oak', '45 x 50 x 92 cm', 'A rustic ladder-back chair hand-crafted by artisans with a woven-look seat.', '1506439773649-6e0eb8cfb237'],
    ['Marigold Armchair & Ottoman', 22999, 29999, 4.7, 341, 'Velvet, rubberwood', 'Mustard', '72 x 78 x 88 cm', 'A cosy wingback armchair with matching footstool, made for chai-and-book afternoons.', '1550226891-ef816aed4a98'],
    ['Tangerine Accent Chair', 12999, 16999, 4.2, 274, 'Moulded polymer', 'Tangerine', '60 x 58 x 80 cm', 'A bold sculptural accent chair that adds a splash of colour to neutral rooms.', '1561677978-583a8c7a4b43'],
    ['Blanc Tufted Chair', 15499, 19999, 4.5, 219, 'Boucle fabric, birch', 'Off White', '64 x 66 x 84 cm', 'Deep button tufting and a rounded back give this chair a soft, couture feel.', '1567538096630-e0c55bd6374c'],
    ['Orbit Swivel Chair', 13999, 17999, 4.4, 503, 'Fabric, steel swivel base', 'Oatmeal', '58 x 60 x 86 cm', 'A 360° swivel chair with a gently curved back, ideal for work-from-home setups.', '1580480055273-228ff5388ef8'],
    ['Rosa Velvet Armchair', 16999, 21999, 4.6, 367, 'Velvet, engineered wood', 'Blush Pink', '70 x 72 x 82 cm', 'A plush velvet armchair in blush pink with squared arms and a tufted back.', '1586158291800-2665f07bba79'],
    ['Windsor Dining Chair', 9499, 12999, 4.5, 452, 'Fabric, beech wood', 'Fog Grey', '52 x 56 x 95 cm', 'A high-back upholstered dining chair with elegant splayed wooden legs.', '1598300042247-d088f8ab3a91'],
    ['Saffron Slipper Chair', 14499, 18999, 4.4, 186, 'Velvet, sheesham legs', 'Saffron Gold', '62 x 70 x 86 cm', 'An armless slipper chair with classic tufting and turned dark-wood legs.', '1616627547584-bf28cee262db'],
  ],
  Tables: [
    ['Kaveri Writing Desk', 15999, 21999, 4.5, 621, 'Acacia wood, steel hairpin legs', 'Natural Wood', '120 x 60 x 76 cm', 'A slim writing desk with a drawer, perfect for compact home offices.', '1530018607912-eff2daa1bac4'],
    ['Tikona Side Table', 5999, 7999, 4.3, 834, 'Reclaimed wood', 'Weathered Brown', '50 x 40 x 45 cm', 'An open-shelf side table with chunky reclaimed wood for an earthy, lived-in look.', '1532372320572-cda25653a26d'],
    ['Lumi Round Table', 18999, 24999, 4.4, 309, 'Lacquered MDF, beech legs', 'Matte White', 'Ø 90 x 75 cm', 'A round four-seater table with soft white lacquer and tapered beech legs.', '1533090481720-856c6e3c1fdc'],
    ['Utsav 6-Seater Dining Set', 54999, 72999, 4.6, 412, 'Solid sheesham', 'Provincial Teak', '180 x 90 x 76 cm', 'A generous dining set designed for festive family dinners and everyday meals.', '1560185007-cde436f6a4d0'],
    ['Atelier Trestle Table', 24999, 32999, 4.5, 176, 'Oak veneer, solid legs', 'Light Oak', '160 x 80 x 75 cm', 'A minimalist trestle table that moves easily between workspace and dining.', '1565791380713-1756b9a05343'],
    ['Chai Bistro Table', 12499, 15999, 4.2, 547, 'Rubberwood', 'Honey Oak', 'Ø 75 x 74 cm', 'A petite round bistro table for balconies, breakfast nooks and small kitchens.', '1577140917170-285929fb55b7'],
    ['Banyan Dining Table', 46999, 61999, 4.7, 233, 'Solid acacia', 'Warm Walnut', '200 x 95 x 76 cm', 'A long live-edge inspired table with deep grain that seats eight comfortably.', '1604578762246-41134e37f9cc'],
    ['Scholar Study Table', 11999, 15999, 4.4, 978, 'Engineered wood, metal frame', 'Natural Pine', '110 x 55 x 75 cm', 'A clean study table with angled legs and room for a laptop, lamp and books.', '1611269154421-4e27233ac5c7'],
    ['Imperial Dining Table', 59999, 78999, 4.8, 152, 'Solid teak', 'Rich Teak', '210 x 100 x 76 cm', 'A statement six-to-eight seater dining table finished by hand in rich teak.', '1615066390971-03e4e1c36ddf'],
    ['Verdant Dining Table', 34999, 45999, 4.5, 268, 'Ash wood, marble-look top', 'Ivory & Oak', '150 x 85 x 75 cm', 'A refined dining table that pairs beautifully with velvet chairs for elegant hosting.', '1617806118233-18e1de247200'],
  ],
  Wardrobes: [
    ['Raja Teak 2-Door Wardrobe', 48999, 63999, 4.6, 341, 'Solid teak wood', 'Rich Teak', '100 x 58 x 200 cm', 'A classic two-door wardrobe with hanging space, shelves and a hidden locker.', '1558997519-83ea9252edf8'],
    ['Sahara Tall Wardrobe', 39999, 52999, 4.4, 489, 'Engineered wood, oak finish', 'Sand Oak', '90 x 55 x 210 cm', 'A tall single-bay wardrobe with clean lines and adjustable internal shelving.', '1595428774223-ef52624120d2'],
    ['Alba 6-Drawer Chest', 21999, 28999, 4.3, 612, 'MDF, metal handles', 'Glossy White', '120 x 45 x 80 cm', 'A wide chest of drawers that doubles as dresser storage for folded clothing.', '1513694203232-719a280e022f'],
    ['Lotus Dresser Wardrobe', 26999, 34999, 4.4, 297, 'Engineered wood, oak legs', 'White & Oak', '150 x 45 x 75 cm', 'A low wardrobe-dresser with soft-close doors and an open display niche.', '1556020685-ae41abfc9365'],
    ['Granth Open Shelf Wardrobe', 32999, 42999, 4.5, 218, 'Solid pine', 'Natural Pine', '160 x 40 x 210 cm', 'Floor-to-ceiling open shelving for clothes, linens and books in one tidy unit.', '1594620302200-9a762244a156'],
    ['Oasis Sideboard Wardrobe', 28999, 37999, 4.4, 164, 'Mango wood, cane panels', 'Honey Mango', '140 x 45 x 80 cm', 'Cane-panelled doors keep linens and accessories breathable and neatly hidden.', '1616046229478-9901c5536a45'],
    ['Ochre Storage Cabinet', 31999, 41999, 4.5, 143, 'Engineered wood, brass handles', 'Ochre Gold', '160 x 45 x 85 cm', 'A ribbed-door storage cabinet with brass detailing and adjustable shelves.', '1618219908412-a29a1bb7b86e'],
    ['Atelier Walk-In Wardrobe', 89999, 115999, 4.8, 97, 'Powder-coated steel, oak shelves', 'White & Oak', '240 x 60 x 230 cm', 'An open walk-in wardrobe system with hanging rails, shoe shelves and drawers.', '1614631446501-abcf76949eca'],
    ['Nimbus Slim Wardrobe', 19999, 25999, 4.2, 731, 'Engineered wood', 'Matte White', '60 x 50 x 180 cm', 'A slim white wardrobe with push-to-open doors, made for compact bedrooms.', '1567225557594-88d73e55f2cb'],
    ['Noir Glass-Door Wardrobe', 64999, 84999, 4.7, 121, 'Tinted glass, walnut frame', 'Smoked Walnut', '100 x 55 x 220 cm', 'A tall glass-fronted wardrobe with internal lighting to display your finest pieces.', '1622372738946-62e02505feb3'],
  ],
}

export const PRODUCTS: Product[] = (Object.keys(DATA) as Category[]).flatMap((category) =>
  DATA[category].map(([name, price, mrp, rating, reviews, material, colour, dimensions, description, photoId], i) => ({
    id: `${category.toLowerCase()}-${i + 1}`,
    name,
    category,
    price,
    mrp,
    rating,
    reviews,
    material,
    colour,
    dimensions,
    description,
    image: unsplash(photoId),
  })),
)

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id)
}

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
export const formatINR = (value: number) => inr.format(value)

export const discountPercent = (p: Product) => Math.round(((p.mrp - p.price) / p.mrp) * 100)

export const FREE_DELIVERY_THRESHOLD = 25000
export const DELIVERY_FEE = 999
