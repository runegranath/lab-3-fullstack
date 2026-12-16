<template>
  <div class="container">
    <section class="about-wrapper">
      <h1>Reflektioner kring Vue.js</h1>
      <p class="lead">
        En sammanfattning av arbetet med att bygga en Single-Page-Application (SPA) i Vue 3 kopplad
        mot ett externt REST-API.
      </p>

      <div class="reflection-grid">
        <article class="reflection-card">
          <h2>Installation och att komma igång</h2>
          <p>
            Vue var lätt att komma igång med där Vue Router valdes till direkt under installationen.
            Utvecklingsservern Vite var redan en bekant miljö från tidigare projekt och istället för
            Angulars köttigare standardstruktur behövdes det minimal städning av projektmappen och
            allt som fanns för uppgiftens syfte var redan på plats.
          </p>
        </article>

        <article class="reflection-card">
          <h2>Vad har gått bra?</h2>
          Att jobba med scoped css har känts naturligt när man kommer upp i en enklare strukur med
          flera komponenter som kan ha olika stilar. Mycket av syntax och funktioner som two-way
          binding kändes också det då saker som Angulars ngModel, routerLink och Vite såg likadana
          ut. Så erfarenheten av Angular innan var en stor fördel och sättet som CSS hanterade scope
          kändes mer intuitivt än Angulars ViewEncapsulation.

          <p></p>
        </article>

        <article class="reflection-card">
          <h2>Vad upplevdes svårt?</h2>

          <p>
            När man förstår flödet av props, emits och event handling känns ramverket mer
            lätthanterligt.
          </p>
        </article>

        <article class="reflection-card">
          <h2>Slutaktigt intryck av Vue.js</h2>

          <p>
            Ett mer lättviktigt Frontend-ramverk som ändå var väldigt intuitivt och lätt att börja
            arbeta med samt hantera tillsammans med backend.
          </p>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-wrapper h1 {
  color: var(--primary);
  font-size: 1.9rem;
  margin-bottom: 0.5rem;
}

.lead {
  color: var(--text-muted);
  font-size: 1.05rem;
  margin-bottom: 2rem;
  max-width: 70ch;
}

.reflection-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.25rem;
}

.reflection-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.reflection-card h2 {
  color: var(--primary);
  font-size: 1.2rem;
  margin-bottom: 0.65rem;
}

.reflection-card p {
  color: var(--text-main);
  font-size: 0.96rem;
}

code {
  background-color: #eef2ef;
  color: var(--primary);
  padding: 0.15rem 0.35rem;
  border-radius: 4px;
  font-size: 0.88em;
}
</style>
