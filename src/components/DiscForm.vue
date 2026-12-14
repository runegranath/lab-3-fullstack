<script setup>
    import { ref } from 'vue'

    // Tar emot laddningsstatus från föräldern så knappen kan låsas under POST-anrop
    defineProps({
        submitting: {
            type: Boolean,
            default: false,
        },
    })

    // Definierar händelsen som skickas upp till DiscsView
    const emit = defineEmits(['add-disc'])

    // Reaktiva variabler kopplade till formuläret via v-model
    const name = ref('')
    const speed = ref(7)
    const inBag = ref(true)
    const validationError = ref('')

    function handleSubmit() {
        validationError.value = ''

        if (!name.value.trim()) {
            validationError.value = 'Ange ett namn på discen.'
            return
        }

        if (speed.value < 1 || speed.value > 15) {
            validationError.value = 'Speed måste vara ett heltal mellan 1 och 15.'
            return
        }

        // Skickar det nya disc-objektet uppåt till föräldrakomponenten
        emit('add-disc', {
            name: name.value.trim(),
            speed: Number(speed.value),
            in_bag: Boolean(inBag.value),
        })

        // Återställer formuläret efter inskick
        name.value = ''
        speed.value = 7
        inBag.value = true
    }
</script>

<template>
    <form class="disc-form" @submit.prevent="handleSubmit">
        <h2>Lägg till ny disc</h2>

        <p v-if="validationError" class="validation-msg">{{ validationError }}</p>

        <div class="form-grid">
            <div class="form-group">
                <label for="disc-name">Namn &amp; modell</label>
                <input id="disc-name" v-model="name" type="text" maxlength="255" placeholder="T.ex. Innova Destroyer"
                    required />
            </div>

            <div class="form-group">
                <label for="disc-speed">Speed (1–15)</label>
                <input id="disc-speed" v-model.number="speed" type="number" min="1" max="15" required />
            </div>

            <div class="form-group checkbox-group">
                <label class="checkbox-label">
                    <input v-model="inBag" type="checkbox" />
                    <span>Ligger i discbagen</span>
                </label>
            </div>
        </div>

        <button type="submit" class="submit-btn" :disabled="submitting">
            {{ submitting ? 'Sparar...' : 'Lägg till disc' }}
        </button>
    </form>
</template>

<style scoped>
    .disc-form {
        background-color: var(--bg-surface);
        border: 1px solid var(--border-color);
        border-radius: var(--radius);
        padding: 1.5rem;
        margin-bottom: 2rem;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    }

    .disc-form h2 {
        color: var(--primary);
        font-size: 1.3rem;
        margin-bottom: 1rem;
    }

    .validation-msg {
        color: var(--danger);
        background-color: #fef2f2;
        border: 1px solid #fecaca;
        padding: 0.6rem 0.9rem;
        border-radius: var(--radius);
        margin-bottom: 1rem;
        font-size: 0.92rem;
    }

    .form-grid {
        display: grid;
        grid-template-columns: 2fr 1fr 1fr;
        gap: 1rem;
        align-items: end;
        margin-bottom: 1.25rem;
    }

    .form-group {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
    }

    .form-group label {
        font-weight: 600;
        font-size: 0.92rem;
        color: var(--text-main);
    }

    .form-group input[type='text'],
    .form-group input[type='number'] {
        padding: 0.6rem 0.75rem;
        border: 1px solid var(--border-color);
        border-radius: var(--radius);
        font-size: 1rem;
        font-family: inherit;
    }

    .form-group input:focus {
        outline: 2px solid var(--primary-hover);
        border-color: var(--primary);
    }

    .checkbox-group {
        padding-bottom: 0.45rem;
    }

    .checkbox-label {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
    }

    .checkbox-label input[type='checkbox'] {
        width: 1.1rem;
        height: 1.1rem;
        accent-color: var(--primary);
    }

    .submit-btn {
        background-color: var(--primary);
        color: #ffffff;
        border: none;
        padding: 0.7rem 1.35rem;
        border-radius: var(--radius);
        font-size: 1rem;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.2s;
    }

    .submit-btn:hover:not(:disabled) {
        background-color: var(--primary-hover);
    }

    .submit-btn:disabled {
        opacity: 0.65;
        cursor: not-allowed;
    }

    @media (max-width: 720px) {
        .form-grid {
            grid-template-columns: 1fr;
        }
    }
</style>