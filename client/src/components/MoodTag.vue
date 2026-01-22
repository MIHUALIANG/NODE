<template>
  <span
    class="mood-tag inline-flex items-center justify-center w-10 h-10 rounded-full"
    :class="moodClass"
  >
    <span class="text-lg">{{ moodEmoji }}</span>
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
    class: "bg-white text-black",
  },
  calm: {
    label: "Calm",
    emoji: "😌",
    class: "bg-white text-black",
  },
  sad: {
    label: "Sad",
    emoji: "😢",
    class: "bg-black text-white",
  },
  tired: {
    label: "Tired",
    emoji: "😴",
    class: "bg-black text-white",
  },
  neutral: {
    label: "Neutral",
    emoji: "😐",
    class: "bg-black text-white",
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
