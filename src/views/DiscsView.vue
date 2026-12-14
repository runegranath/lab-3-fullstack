<script setup>
import { ref, onMounted } from 'vue'
import DiscForm from '../components/DiscForm.vue'
import DiscTable from '../components/DiscTable.vue'

const API_URL = 'https://discgolf-api-lab2.onrender.com/api/discs'

// Reaktiv data för listan, laddningsstatus och eventuella felmeddelanden
const discs = ref([])
const loading = ref(true)
const submitting = ref(false)
const errorMessage = ref('')
const statusMessage = ref('')

// READ: Hämta alla discar från REST-API:et
async function fetchDiscs() {
  loading.value = true
  errorMessage.value = ''

  try {
    const response = await fetch(API_URL, {
      headers: {
        Accept: 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Kunde inte hämta discar (HTTP ${response.status})`)
    }

    discs.value = await response.json()
  } catch (error) {
    errorMessage.value =
      'Kunde inte ansluta till webbtjänsten. Om Render-servern vilat kan ett nytt försök behövas.'
    console.error(error)
  } finally {
    loading.value = false
  }
}

// CREATE: Skicka POST-anrop när DiscForm emitterar 'add-disc'
async function handleAddDisc(newDisc) {
  submitting.value = true
  errorMessage.value = ''
  statusMessage.value = ''

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newDisc),
    })

    if (!response.ok) {
      throw new Error(`Kunde inte spara discen (HTTP ${response.status})`)
    }

    const createdDisc = await response.json()
    // Uppdaterar den reaktiva listan direkt utan omladdning
    discs.value.push(createdDisc)
    statusMessage.value = `"${createdDisc.name}" lades till i samlingen!`
  } catch (error) {
    errorMessage.value = 'Något gick fel när discen skulle sparas.'
    console.error(error)
  } finally {
    submitting.value = false
  }
}

// DELETE: Skicka DELETE-anrop när DiscTable emitterar 'delete-disc'
async function handleDeleteDisc(id) {
  errorMessage.value = ''
  statusMessage.value = ''

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Kunde inte radera discen (HTTP ${response.status})`)
    }

    // Filtrerar bort den raderade discen ur den reaktiva arrayen
    discs.value = discs.value.filter((disc) => disc.id !== id)
    statusMessage.value = 'Discen har raderats.'
  } catch (error) {
    errorMessage.value = 'Kunde inte radera discen från webbtjänsten.'
    console.error(error)
  }
}

// Kör GET-anropet automatiskt när komponenten monteras i DOM:en
onMounted(() => {
  fetchDiscs()
})
</script>

<template>
  <div class="container">
    <section class="discs-header">
      <h1>Min Discbag</h1>
      <p>Hantera din discsamling direkt mot Laravel-API:et på Render.</p>
    </section>

    <!-- Barnkomponent 1: Formulär som emitterar 'add-disc' -->
    <DiscForm :submitting="submitting" @add-disc="handleAddDisc" />

    <!-- Feedback-meddelanden -->
    <p v-if="statusMessage" class="feedback success">{{ statusMessage }}</p>
    <p v-if="errorMessage" class="feedback error">{{ errorMessage }}</p>

    <!-- Laddningsindikator eller barnkomponent 2 (Tabell med props & emit) -->
    <div v-if="loading" class="loading-box">
      <p>Hämtar discar från API:et... (första anropet mot Render kan ta upp till 30 sek)</p>
    </div>

    <DiscTable v-else :discs="discs" @delete-disc="handleDeleteDisc" />
  </div>
</template>

<style scoped>
.discs-header {
  margin-bottom: 1.5rem;
}

.discs-header h1 {
  color: var(--primary);
  font-size: 1.9rem;
  margin-bottom: 0.25rem;
}

.discs-header p {
  color: var(--text-muted);
}

.feedback {
  padding: 0.75rem 1rem;
  border-radius: var(--radius);
  margin-bottom: 1.25rem;
  font-weight: 500;
}

.feedback.success {
  background-color: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.feedback.error {
  background-color: #fef2f2;
  color: var(--danger);
  border: 1px solid #fecaca;
}

.loading-box {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  padding: 2rem;
  text-align: center;
  color: var(--text-muted);
}
</style>
