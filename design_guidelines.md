# Purefy Luxembourg - Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based with Professional Service Focus

Drawing inspiration from modern service industry leaders with emphasis on trust-building, clear value propositions, and conversion optimization. The design balances professional credibility (B2B) with approachable, consumer-friendly aesthetics (B2C).

**Core Principles:**
- Trust through transparency: Prominent guarantees, testimonials, and certifications
- Clarity over complexity: Direct messaging with clear paths to conversion
- Visual proof: Product imagery, installation photos, before/after comparisons
- Accessibility: Multi-market appeal (residential, business, industrial)

## Typography

**Font Families:**
- Primary: 'Inter' or 'DM Sans' (Google Fonts) - clean, modern sans-serif
- Headings: Use primary font with varied weights

**Hierarchy:**
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold, leading-tight
- Section Headlines: text-3xl md:text-4xl lg:text-5xl, font-bold
- Subsection Titles: text-2xl md:text-3xl, font-semibold
- Card Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, font-normal, leading-relaxed
- Small Print: text-sm, font-normal

## Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 8, 12, 16, 20, 24, 32
- Micro spacing (within components): p-2, p-4, gap-2, gap-4
- Component spacing: p-8, py-12, px-8
- Section spacing: py-20 md:py-32, px-4 md:px-8
- Large breaks: mb-32, mt-24

**Container Strategy:**
- Max-width: max-w-7xl for content sections
- Full-width backgrounds with contained content
- Consistent horizontal padding: px-4 md:px-8 lg:px-12

**Grid Systems:**
- Expertise cards: grid grid-cols-1 md:grid-cols-3 gap-8
- Values grid: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12
- Blog cards: grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8

## Component Library

### Navigation
- Sticky header with subtle shadow on scroll
- Logo left, navigation center/right
- Dropdown menus for "Secteurs" (Particuliers, Entreprises, Industries)
- Language selector (FR, DE, LUX flags/text)
- Primary CTA button: "Devis Gratuit" (prominent, always visible)
- Mobile: Hamburger menu with slide-in panel

### Hero Section
- Height: min-h-[600px] md:min-h-[700px] lg:min-h-[800px]
- Split layout or centered content with background image
- Large, bold headline emphasizing water quality/lifetime guarantee
- Subheading explaining value proposition
- Dual CTAs: Primary "Devis Gratuit" + Secondary "Quel adoucisseur choisir?"
- Hero image: Professional water softener installation or clean water imagery with slight overlay for text readability
- Buttons on images: Use backdrop-blur-sm bg-white/20 for glass-morphism effect

### Expertise Cards (3-column)
- Wave triangle SVG backgrounds (recreate similar wave shapes in different orientations)
- Each card: Particuliers (wave_tri_01), Entreprises (wave_tri_03), Industries (wave_tri_02)
- Card structure: Icon/graphic, bold title, 2-3 line description, arrow link
- Hover: Subtle lift effect (translate-y-[-4px]) and shadow increase
- Height: min-h-[400px] for consistency

### Values Grid (6 items, 3 columns on desktop)
- Icon at top (use Heroicons outline style)
- Title below icon
- 2-3 line description
- "EN SAVOIR PLUS" link
- Icons: Package (Durabilité), Banknotes (Transparence), Shield (Garantie), CurrencyDollar (Accessibilité), Leaf (Écologie), Heart (Santé)

### Testimonial Section
- Centered heading: "La vérité sort de la bouche des clients 👇"
- Embedded YouTube video with rounded corners (rounded-xl)
- 16:9 aspect ratio container
- Optional: Additional text testimonials in card format below video

### Blog Section
- Section title: "Nos meilleurs ressources pour améliorer votre quotidien"
- Card design: Image top, category badge, title, excerpt, author name, reading time
- 3-column grid on desktop, stack on mobile
- "Voir les articles" button at bottom

### Quote Request Form
- Two-column layout on desktop (form left, info/benefits right)
- Fields: Nom, Email, Téléphone, Type (Particulier/Entreprise/Industrie), Message
- Large, prominent submit button
- Trust indicators nearby: "Réponse sous 24h", "Sans engagement"
- Validation with helpful error messages

### Footer
- Multi-column layout: About, Services, Resources, Contact
- Career section with brief description and email CTA
- Social media icons
- Trust badges/certifications
- Newsletter signup (optional)
- Copyright and legal links

## Images

**Hero Section:** 
Large, high-quality image of modern water softener installation or sparkling clean water. Image should convey professionalism and cleanliness. Subtle overlay (bg-gradient-to-r from-blue-900/40 to-transparent) for text readability.

**Expertise Cards:**
Use wave triangle SVG backgrounds in three orientations - abstract, geometric shapes that add visual interest without overwhelming content.

**Values Section:**
Icon-based, no photography needed - use Heroicons for consistency.

**Testimonial:**
YouTube video embed - no additional imagery needed.

**Blog Cards:**
Each article card needs a featured image (400x300 aspect ratio). Topics: water quality, home maintenance, eco-friendly living.

**Particuliers/Entreprises/Industries Sections:**
Include lifestyle/contextual photography:
- Particuliers: Family home, clean bathroom/kitchen
- Entreprises: Restaurant/hotel setting  
- Industries: Industrial facility/equipment

## Interaction & Animation

**Minimal Animation Strategy:**
- Button hovers: Slight bg color darkening, no elaborate effects
- Card hovers: translate-y-[-4px] with shadow transition
- Nav scroll: Opacity change on background
- Form focus: Ring highlight on inputs
- NO scroll-triggered animations, parallax, or flashy effects

**Transitions:**
Use transition-all duration-300 ease-in-out sparingly on interactive elements only.

## Accessibility

- Maintain 4.5:1 contrast ratio minimum
- Form labels always visible (not placeholder-only)
- Focus indicators on all interactive elements
- Semantic HTML throughout
- Alt text for all images

## Page-Specific Layouts

**Homepage:** Hero → Expertise Cards → Values Grid → Featured Article → Testimonial Video → Quote Form → Blog Preview → Footer

**Secteurs Pages:** Hero with sector-specific imagery → Benefits list → Use cases → Product recommendations → Quote CTA → Related articles

**Blog:** Grid layout with filters by category → Individual post pages with featured image, content, related articles