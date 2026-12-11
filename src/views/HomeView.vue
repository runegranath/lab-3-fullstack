<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="container">
    <!-- Hero / Banner -->
    <section class="hero-banner">
      <div class="hero-overlay">
        <h1>Välkommen till DiscBag</h1>
        <p>
          Håll koll på dina discar, deras fartvärden och vilka som faktiskt ligger nedpackade i
          väskan inför nästa runda på banan.
        </p>
        <RouterLink to="/discs" class="cta-btn">Öppna min discbag &rarr;</RouterLink>
      </div>
    </section>

    <!-- Kort presentation av fritidsintresset -->
    <section class="intro-section">
      <h2>Om fritidsintresset discgolf</h2>
      <p>
        Discgolf (även kallat frisbeegolf) spelas på en bana med 9(kortvariant) eller 18 hål där
        målet är att kasta en disc från utkastplatsen (tee) ner inuti en metallkorg(istället för
        golfens hål i marken) på så få kast som möjligt. Sporten kombinerar atletisk förmåga, teknik
        och strategi där valet av disc spelar stor roll för kastets längd och flyktbana. Till
        skillnad från traditionell golf är discgolf en mer tillgänglig sport där inget medlemskap
        krävs och många banor är gratis att spela på. Många banor är också belägna i tätare skogar
        där hålen har formats ut och använder naturliga hinder. Underhåll krävs men inte i samma
        utsträckning som golfbanor där gräset kräver konstant kemisk besprutning.
      </p>

      <div class="disc-types-grid">
        <article class="info-card">
          <h3>Putter (Speed 1–3)</h3>
          <p>
            Långsamma och raka discar med hög kontroll. Används främst vid korta inspel och för att
            sätta sista kastet i korgen.
          </p>
        </article>

        <article class="info-card">
          <h3>Midrange (Speed 4–6)</h3>
          <p>
            Allround-discar som ger pålitlig precision på medellånga distanser och trånga skogshål
            där linjen är viktigare än maxlängd.
          </p>
        </article>

        <article class="info-card">
          <h3>Driver (Speed 7–15)</h3>
          <p>
            Snabba discar med vass profil som skär genom luften och ger maximal längd från utkastet
            när man behöver nå långt ner på fairway.
          </p>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero-banner {
  border-radius: var(--radius);
  overflow: hidden;
  background-color: var(--primary);
  background-image:
    linear-gradient(rgba(27, 67, 50, 0.72), rgba(27, 67, 50, 0.85)), url('/images/GGbanner.jpeg');
  background-size: cover;
  background-position: center;
  color: #ffffff;
  margin-bottom: 2.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.hero-overlay {
  padding: 4rem 2rem;
  max-width: 680px;
}

.hero-overlay h1 {
  font-size: 2.25rem;
  line-height: 1.2;
  margin-bottom: 1rem;
}

.hero-overlay p {
  font-size: 1.1rem;
  color: #f3f4f6;
  margin-bottom: 1.75rem;
}

.cta-btn {
  display: inline-block;
  background-color: var(--accent);
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  padding: 0.75rem 1.4rem;
  border-radius: var(--radius);
  transition:
    opacity 0.2s,
    transform 0.1s;
}

.cta-btn:hover {
  opacity: 0.92;
}

.intro-section h2 {
  color: var(--primary);
  font-size: 1.6rem;
  margin-bottom: 0.75rem;
}

.intro-section > p {
  color: var(--text-muted);
  max-width: 75ch;
  margin-bottom: 2rem;
}

.disc-types-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}

.info-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-top: 4px solid var(--primary);
  border-radius: var(--radius);
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.info-card h3 {
  color: var(--primary);
  margin-bottom: 0.5rem;
  font-size: 1.15rem;
}

.info-card p {
  color: var(--text-muted);
  font-size: 0.95rem;
}

@media (max-width: 600px) {
  .hero-overlay {
    padding: 2.75rem 1.25rem;
  }

  .hero-overlay h1 {
    font-size: 1.75rem;
  }
}
</style>
