<template>
  <div class="mood-selector">
    <div
      v-for="mood in moods"
      :key="mood.value"
      class="mood-option"
      :class="{ 'is-selected': modelValue === mood.value }"
      @click="selectMood(mood)"
    >
      <div class="mood-icon">
        <svg v-if="mood.value === 'happy'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
          <line x1="9" y1="9" x2="9.01" y2="9"/>
          <line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
        <svg v-else-if="mood.value === 'calm'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M8 12s1.5 2 4 2 4-2 4-2"/>
          <line x1="9" y1="9" x2="9.01" y2="9"/>
          <line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
        <svg v-else-if="mood.value === 'sad'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M16 16s-1.5-2-4-2-4 2-4 2"/>
          <line x1="9" y1="9" x2="9.01" y2="9"/>
          <line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
        <svg v-else-if="mood.value === 'tired'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
          <line x1="9" y1="9" x2="9.01" y2="9"/>
          <line x1="15" y1="9" x2="15.01" y2="9"/>
          <path d="M12 2v2"/>
          <path d="M12 20v2"/>
          <path d="M4.93 4.93l1.41 1.41"/>
          <path d="M17.66 17.66l1.41 1.41"/>
          <path d="M2 12h2"/>
          <path d="M20 12h2"/>
          <path d="M6.34 17.66l-1.41 1.41"/>
          <path d="M19.07 4.93l-1.41 1.41"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="8" y1="15" x2="16" y2="15"/>
          <line x1="9" y1="9" x2="9.01" y2="9"/>
          <line x1="15" y1="9" x2="15.01" y2="9"/>
        </svg>
      </div>
      <span class="mood-label">{{ mood.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  modelValue: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['update:modelValue']);

const moods = [
  { value: 'happy', label: 'Happy', color: '#2d7cf0' },
  { value: 'calm', label: 'Calm', color: '#10b981' },
  { value: 'sad', label: 'Sad', color: '#8b8b8b' },
  { value: 'tired', label: 'Tired', color: '#f59e0b' },
  { value: 'neutral', label: 'Neutral', color: '#6b7280' }
];

const selectMood = (mood) => {
  emit('update:modelValue', mood.value);
};
</script>

<style scoped>
.mood-selector {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 0.75rem;
}

.mood-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  background: #ffffff;
  border: 2px solid #e5e7eb;
  border-radius: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mood-option:hover {
  border-color: #2d7cf0;
  background: #f8fafc;
  transform: translateY(-0.125rem);
}

.mood-option.is-selected {
  border-color: #2d7cf0;
  background: rgba(45, 124, 240, 0.05);
  box-shadow: 0 0 0 2px rgba(45, 124, 240, 0.1);
}

.mood-icon {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6b7280;
  transition: all 0.2s ease;
}

.mood-option:hover .mood-icon {
  color: #2d7cf0;
}

.mood-option.is-selected .mood-icon {
  color: #2d7cf0;
}

.mood-icon svg {
  width: 100%;
  height: 100%;
}

.mood-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: #323232;
  text-transform: capitalize;
}

.mood-option.is-selected .mood-label {
  color: #2d7cf0;
  font-weight: 600;
}
</style>
