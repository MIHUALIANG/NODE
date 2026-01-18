<template>
  <div
    class="entry-card relative bg-ios-bg-secondary px-4 py-3 active:bg-ios-gray-100 transition-colors cursor-pointer"
    @click="handleClick"
  >
    <div class="flex items-start gap-3">
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 mb-1">
          <span class="text-sm font-medium text-ios-text-primary truncate">
            {{ entry.title || '无标题' }}
          </span>
          <MoodTag :mood="entry.mood" />
        </div>

        <div class="flex items-center gap-2 mb-2">
          <span class="text-xs text-ios-text-secondary">
            {{ formatDate(entry.date) }}
          </span>
          <span class="text-ios-text-tertiary">·</span>
          <span class="text-xs text-ios-text-secondary">
            {{ getTypeLabel(entry.type) }}
          </span>
        </div>

        <p class="text-sm text-ios-text-secondary line-clamp-2 leading-relaxed">
          {{ entry.content }}
        </p>

        <div
          v-if="entry.images && entry.images.length > 0"
          class="flex items-center gap-1 mt-2 text-xs text-ios-text-secondary"
        >
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span>{{ entry.images.length }}</span>
        </div>
      </div>

      <svg
        class="w-5 h-5 text-ios-text-tertiary flex-shrink-0"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 5l7 7-7 7"
        />
      </svg>
    </div>
  </div>
</template>

<script setup>
import MoodTag from "./MoodTag.vue";

const props = defineProps({
  entry: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["click"]);

const handleClick = () => {
  emit("click", props.entry);
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getTypeLabel = (type) => {
  const labels = {
    note: "笔记",
    thought: "想法",
    mood: "心情",
    idea: "创意",
  };
  return labels[type] || type;
};
</script>
