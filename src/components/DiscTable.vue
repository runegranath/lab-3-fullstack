<script setup>
defineProps({
  discs: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['delete-disc'])

function confirmDelete(disc) {
  if (confirm(`Vill du verkligen radera "${disc.name}"?`)) {
    emit('delete-disc', disc.id)
  }
}
</script>

<template>
  <div class="table-wrapper">
    <p v-if="discs.length === 0" class="empty-state">
      Inga discar hittades i databasen. Lägg till din första disc i formuläret ovan!
    </p>

    <table v-else class="disc-table">
      <thead>
        <tr>
          <th>Namn</th>
          <th>Speed</th>
          <th>I väskan</th>
          <th class="actions-col">Åtgärd</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="disc in discs" :key="disc.id">
          <td class="disc-name">{{ disc.name }}</td>
          <td>
            <span class="speed-badge">Speed {{ disc.speed }}</span>
          </td>
          <td>
            <span :class="['status-badge', disc.in_bag ? 'in-bag' : 'not-in-bag']">
              {{ disc.in_bag ? 'Ja, i väskan' : 'Ej i bagen' }}
            </span>
          </td>
          <td class="actions-col">
            <button type="button" class="delete-btn" @click="confirmDelete(disc)">Radera</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.table-wrapper {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius);
  overflow-x: auto;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.empty-state {
  padding: 2rem;
  text-align: center;
  color: var(--text-muted);
}

.disc-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.disc-table th,
.disc-table td {
  padding: 0.9rem 1.1rem;
  border-bottom: 1px solid var(--border-color);
}

.disc-table th {
  background-color: #eef2ef;
  color: var(--primary);
  font-weight: 700;
  font-size: 0.92rem;
}

.disc-table tbody tr:last-child td {
  border-bottom: none;
}

.disc-table tbody tr:hover {
  background-color: #f9fafb;
}

.disc-name {
  font-weight: 600;
}

.speed-badge {
  display: inline-block;
  background-color: #e5e7eb;
  color: var(--text-main);
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-badge {
  display: inline-block;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-badge.in-bag {
  background-color: #dcfce7;
  color: #166534;
}

.status-badge.not-in-bag {
  background-color: #fef3c7;
  color: #92400e;
}

.actions-col {
  text-align: right;
}

.delete-btn {
  background-color: var(--danger);
  color: #ffffff;
  border: none;
  padding: 0.45rem 0.85rem;
  border-radius: var(--radius);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.delete-btn:hover {
  background-color: var(--danger-hover);
}
</style>
