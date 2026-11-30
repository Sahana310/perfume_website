# Immersive Scroll-Driven Luxury Perfume Showcase

A cinematic digital experience showcasing five distinct unbranded luxury perfume flacons in their respective environmental worlds, concluding with a panoramic collection reveal and an interactive Christmas special offer page.

## Experience Architecture

1. **World 01 — Golden Desert**: Amber glass crystal flacon with champagne-gold cap, golden honey liquid, wind-swept monumental dunes, and airborne sand particles.
2. **World 02 — Emerald Forest**: Deep emerald glass flacon with antique bronze cap, lush botanical canopy, volumetric light rays, and drifting tropical flora.
3. **World 03 — Crimson Rose Landscape**: Translucent ruby crystal flacon with rose-gold crown, monumental velvet rose petals, and floating petal flurries.
4. **World 04 — Ocean**: Sapphire refractive flacon with mirror-chrome cap, azure oceanic liquid, crystalline water droplets, and tidal mist.
5. **World 05 — Volcanic Obsidian**: Matte black obsidian flacon with gunmetal titanium cap, charcoal textures, and glowing rising magma embers.
6. **World 06 — The Collection Showcase**: All five flacons assembled on a dark reflective obsidian pedestal under studio rim lighting with interactive inspection.
7. **World 07 — TRIGGER10X Christmas Special Offer**: Dual-device mockup showcase (desktop browser & mobile phone) with live floating bottles, dynamic copy ("Your Brand Could Look Like This.", ₹3,999 promotional offer), and direct WhatsApp call to action.

## Technical Highlights

- **Visual Architecture**: Photorealistic luxury flacons rendered with precise optical reflections, liquid refraction, and metallic specular highlights.
- **Scroll Synchronization**: Pinned viewport master timeline scrubbed continuously by user scroll velocity and direction; fully reversible forward and backward.
- **Cinematic Environment VFX**: Layered 2D Canvas engine generating world-specific atmospheric motion (heat haze, sand streamlines, volumetric smoke, ocean caustics, and god rays).
- **Interactive Audio**: Web Audio API procedural sound engine generating harmonic drones, atmospheric air sweeps, water drops, and ember crackles corresponding to each environment.
- **Responsive Layout**: Designed and tested across ultra-wide desktop viewports down to single-column mobile viewports (390×844).

## Running the Application Locally

```bash
# Navigate to the project directory
cd luxury-perfume-experience

# Install dependencies (if not already installed)
npm install

# Start the Vite development server
npm run dev

# Or build and run production preview
npm run build
npm run preview
```

Open `http://localhost:3000/` in your browser.
- **Scroll down** to journey through the 5 worlds into the showcase and final offer.
- **Scroll up** to reverse time.
- **Click progress dots** on the right to jump directly to any scene.
- **Toggle Sound** in the top-left corner to activate ambient procedural audio.
