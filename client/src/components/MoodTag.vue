<template>
  <div class="mood-tag flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border" :class="moodClass">
    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="moodIcon" />
    </svg>
    {{ moodLabel }}
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  mood: {
    type: String,
    default: 'neutral'
  }
});

const moodConfig = {
  happy: { 
    label: '开心', 
    class: 'bg-green-900/20 text-green-400 border-green-900/30',
    icon: 'M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  calm: { 
    label: '平静', 
    class: 'bg-blue-900/20 text-blue-400 border-blue-900/30',
    icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z'
  },
  sad: { 
    label: '难过', 
    class: 'bg-purple-900/20 text-purple-400 border-purple-900/30',
    icon: 'M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  excited: { 
    label: '兴奋', 
    class: 'bg-yellow-900/20 text-yellow-400 border-yellow-900/30',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z'
  },
  tired: { 
    label: '疲惫', 
    class: 'bg-gray-700/20 text-gray-400 border-gray-700/30',
    icon: 'M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z'
  },
  neutral: { 
    label: '平静', 
    class: 'bg-gray-700/20 text-gray-400 border-gray-700/30',
    icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z'
  }
};

const moodLabel = computed(() => {
  return moodConfig[props.mood]?.label || '平静';
});

const moodClass = computed(() => {
  return moodConfig[props.mood]?.class || moodConfig.neutral.class;
});

const moodIcon = computed(() => {
  return moodConfig[props.mood]?.icon || moodConfig.neutral.icon;
});
</script>
