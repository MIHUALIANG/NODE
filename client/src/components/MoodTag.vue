<template>
  <span
    class="mood-tag inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
    :class="moodClass"
  >
    <span class="text-xs">{{ moodEmoji }}</span>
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
    label: "开心",
    emoji: "😊",
    class: "bg-ios-blue/10 text-ios-blue",
  },
  calm: {
    label: "平静",
    emoji: "😌",
    class: "bg-ios-blue/10 text-ios-blue",
  },
  sad: {
    label: "难过",
    emoji: "😢",
    class: "bg-ios-gray-200 text-ios-gray-700",
  },
  excited: {
    label: "兴奋",
    emoji: "🎉",
    class: "bg-ios-yellow-100 text-ios-yellow-700",
  },
  tired: {
    label: "疲惫",
    emoji: "😴",
    class: "bg-ios-gray-200 text-ios-gray-700",
  },
  neutral: {
    label: "平静",
    emoji: "😐",
    class: "bg-ios-gray-200 text-ios-gray-700",
  },
};

const moodLabel = computed(() => {
  return moodConfig[props.mood]?.label || "平静";
});

const moodClass = computed(() => {
  return moodConfig[props.mood]?.class || moodConfig.neutral.class;
});

const moodEmoji = computed(() => {
  return moodConfig[props.mood]?.emoji || moodConfig.neutral.emoji;
});
</script>
