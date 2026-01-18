<template>
  <div
    class="entry-card group relative bg-gradient-to-br from-bg-secondary to-bg-tertiary rounded-xl p-6 shadow-card hover:shadow-2xl transition-all duration-300 cursor-pointer border border-transparent hover:border-accent/30 overflow-hidden"
    @click="handleClick"
  >
    <div
      class="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors"
    ></div>

    <div class="relative">
      <div class="flex items-start justify-between mb-4">
        <div class="flex items-center gap-3">
          <div
            class="flex items-center gap-2 px-3 py-1.5 bg-bg-primary/50 rounded-lg"
          >
            <svg
              class="w-4 h-4 text-accent"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span class="text-sm text-text-secondary font-medium">{{
              formatDate(entry.date)
            }}</span>
          </div>
          <MoodTag :mood="entry.mood" />
        </div>
        <span
          class="text-xs text-text-secondary opacity-60 px-2 py-1 bg-bg-primary/50 rounded"
          >{{ getTypeLabel(entry.type) }}</span
        >
      </div>

      <h3
        class="text-xl font-semibold text-text-primary mb-3 line-clamp-1 group-hover:text-accent transition-colors"
      >
        {{ entry.title || "无标题" }}
      </h3>

      <p class="text-text-secondary text-sm leading-relaxed line-clamp-2 mb-4">
        {{ entry.content }}
      </p>

      <div class="flex items-center justify-between">
        <div
          v-if="entry.images && entry.images.length > 0"
          class="flex items-center gap-2 text-xs text-text-secondary"
        >
          <svg
            class="w-4 h-4"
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
          <span>{{ entry.images.length }} 张图片</span>
        </div>

        <div
          class="flex items-center gap-1 text-xs text-text-secondary opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <span>查看详情</span>
          <svg
            class="w-4 h-4"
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
