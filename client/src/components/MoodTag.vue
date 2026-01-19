<template>
  <span
    class="mood-tag inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
    :class="moodClass"
  >
    <span class="text-sm">{{ moodEmoji }}</span>
    <span class="text-xs">{{ moodLabel }}</span>
  </span>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  mood: {
    type: String,
    default: "neutral",
  },
});

const moodConfig = {
  happy: {
    label: "Happy",
    emoji: "😊",
    class: "bg-primary-blue/10 text-primary-blue",
  },
  calm: {
    label: "Calm",
    emoji: "😌",
    class: "bg-primary-blue/10 text-primary-blue",
  },
  sad: {
    label: "Sad",
    emoji: "😢",
    class: "bg-text-secondary/10 text-text-secondary",
  },
  excited: {
    label: "Excited",
    emoji: "🎉",
    class: "bg-accent-yellow/20 text-accent-yellow",
  },
  tired: {
    label: "Tired",
    emoji: "😴",
    class: "bg-text-secondary/10 text-text-secondary",
  },
  neutral: {
    label: "Neutral",
    emoji: "😐",
    class: "bg-text-secondary/10 text-text-secondary",
  },
};

const moodLabel = computed(() => {
  return moodConfig[props.mood]?.label || "Neutral";
});

const moodClass = computed(() => {
  return moodConfig[props.mood]?.class || moodConfig.neutral.class;
});

const moodEmoji = computed(() => {
  return moodConfig[props.mood]?.emoji || moodConfig.neutral.emoji;
});
</script>
