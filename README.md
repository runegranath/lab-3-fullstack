# DiscBag – Vue.js Single-Page-Application

Länk till publicerad applikation: [](<>)

En responsiv Single-Page-Application (SPA) utvecklad med **Vue 3** och **Vue Router** för att hantera en discgolfsamling. Applikationen konsumerar ett externt REST-API byggt i Laravel (`[https://discgolf-api-lab2.onrender.com/api/discs](https://discgolf-api-lab2.onrender.com/api/discs)`) och stöder läsning (`GET`), skapande (`POST`) samt radering (`DELETE`) av discar.

## Funktioner och teknik

- **Vue 3 (Composition API & `<script setup>`):** Komponentbaserad arkitektur med tydlig ansvarsfördelning.
- **Vue Router:** Klientbaserad navigering utan sidomladdning mellan startsidan (`/`), discsamlingen (`/discs`) och reflektioner kring Vue (`/info`).
- **Komponentkommunikation:** Använder `props` för att skicka data nedåt till tabellkomponenten (`DiscTable.vue`), `emits` för att skicka händelser uppåt till föräldravyn (`DiscsView.vue`), samt reaktiv data (`ref`) och tvåvägsbindning (`v-model`) i formuläret (`DiscForm.vue`).
- **Komponent-specifik CSS:** Samtliga vyer och komponenter använder `<style scoped>` kombinerat med globala CSS-variabler i `src/assets/main.css`.

## Installation och körning lokalt

1. Klona repot och gå in i projektmappen:
   ```bash
   git clone https://github.com/runegranath/lab3-vue-discgolf.git
   cd lab3-vue-discgolf
   ```
