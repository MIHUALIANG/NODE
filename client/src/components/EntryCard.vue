<template>
  <div class="entry-card-wrapper">
    <div
      class="entry-card finance-card p-6 cursor-pointer group"
      @click="handleClick"
    >
      <div class="circle"></div>

      <div class="flex items-start justify-between mb-4">
        <div class="flex-1 min-w-0">
          <h3
            class="text-title font-semibold text-text-main truncate mb-2 group-hover:text-white transition-colors duration-300"
          >
            {{ entry.title || "Untitled" }}
          </h3>
          <div class="flex items-center gap-2">
            <span
              class="text-caption text-text-secondary group-hover:text-white/80 transition-colors duration-300"
            >
              {{ formatDate(entry.date) }}
            </span>
            <span
              class="text-text-tertiary group-hover:text-white/60 transition-colors duration-300"
              >·</span
            >
            <span
              class="text-caption text-text-secondary group-hover:text-white/80 transition-colors duration-300"
            >
              {{ getTypeLabel(entry.type) }}
            </span>
          </div>
        </div>
        <MoodTag :mood="entry.mood" />
      </div>

      <p
        class="text-body text-text-secondary line-clamp-2 leading-relaxed mb-4 group-hover:text-white/70 transition-colors duration-300"
      >
        {{ entry.content }}
      </p>

      <div class="flex items-center justify-between">
        <div
          v-if="entry.images && entry.images.length > 0"
          class="flex items-center gap-1 text-caption text-text-secondary group-hover:text-white/80 transition-colors duration-300"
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
              stroke-width="1.5"
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span>{{ entry.images.length }} images</span>
        </div>

        <svg
          class="w-5 h-5 text-text-tertiary flex-shrink-0 group-hover:text-white transition-colors duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="1.5"
            d="M9 5l7 7-7 7"
          />
        </svg>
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
    note: "Note",
    thought: "Thought",
    mood: "Mood",
    idea: "Idea",
  };
  return labels[type] || type;
};
</script>

<style>
.entry-card-wrapper {
  position: relative;
}

.entry-card {
  position: relative;
  background: #ffffff;
  overflow: hidden;
  transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.entry-card .circle {
  position: absolute;
  width: 24em;
  height: 24em;
  border-radius: 50%;
  background: #8faadc;
  top: -12em;
  right: -12em;
  opacity: 1;
  transform: scale(0.6);
  transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  z-index: 0;
}

.entry-card:hover .circle {
  opacity: 1;
  transform: scale(10);
  /* width: 5em;
  height: 5em;
  top: -2.5em;
  right: -2.5em; */
}

.entry-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(143, 170, 220, 0.3);
}

.entry-card > * {
  position: relative;
  z-index: 1;
}
</style>
