<template>
  <div class="detail-view">
    <div class="max-w-5xl mx-auto">
      <header class="mb-6">
        <div class="flex items-center justify-between">
          <button
            @click="goBack"
            class="flex items-center gap-2 text-text-secondary hover:text-text-main transition-colors"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back
          </button>
          <h1 class="text-title font-semibold text-text-main">Entry Details</h1>
          <button
            @click="deleteEntry"
            class="flex items-center gap-2 text-red-500 hover:text-red-600 transition-colors"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="1.5"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            Delete
          </button>
        </div>
      </header>

      <div
        v-if="loading"
        class="flex flex-col items-center justify-center py-20"
      >
        <div
          class="w-12 h-12 border-4 border-primary-blue/30 border-t-primary-blue rounded-full animate-spin mb-4"
        ></div>
        <div class="text-text-secondary">Loading...</div>
      </div>

      <div v-else-if="entry" class="space-y-6">
        <div class="finance-card p-6">
          <div class="flex items-center gap-2 mb-4">
            <span
              class="px-3 py-1 bg-primary-blue/10 text-primary-blue rounded-full text-caption font-medium"
            >
              {{ getTypeLabel(entry.type) }}
            </span>
            <span class="text-caption text-text-secondary">{{
              formatDate(entry.date)
            }}</span>
          </div>

          <div class="flex items-start justify-between gap-4 mb-4">
            <h1 class="text-welcome font-semibold text-text-main flex-1">
              {{ entry.title || "Untitled" }}
            </h1>
            <MoodTag :mood="entry.mood" />
          </div>

          <div class="flex items-center gap-4 text-caption text-text-secondary">
            <div class="flex items-center gap-1">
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
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>{{ formatTime(entry.created_at) }}</span>
            </div>
          </div>
        </div>

        <div class="finance-card p-6">
          <div class="flex items-center gap-3 mb-4">
            <div
              class="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center"
            >
              <svg
                class="w-5 h-5 text-primary-blue"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </div>
            <h3 class="text-title font-semibold text-text-main">Content</h3>
          </div>
          <div class="prose prose-invert max-w-none">
            <p
              class="text-body text-text-main whitespace-pre-wrap leading-relaxed"
            >
              {{ entry.content }}
            </p>
          </div>
        </div>

        <div
          v-if="entry.images && entry.images.length > 0"
          class="finance-card p-6"
        >
          <div class="flex items-center gap-3 mb-4">
            <div
              class="w-10 h-10 rounded-xl bg-primary-blue/10 flex items-center justify-center"
            >
              <svg
                class="w-5 h-5 text-primary-blue"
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
            </div>
            <h3 class="text-title font-semibold text-text-main">
              Images ({{ entry.images.length }})
            </h3>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div
              v-for="(image, index) in entry.images"
              :key="index"
              class="group relative aspect-square overflow-hidden rounded-card cursor-pointer finance-card"
              @click="openImage(image)"
            >
              <img
                :src="getImageUrl(image)"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center"
              >
                <svg
                  class="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="flex flex-col items-center justify-center py-20 px-4">
        <div
          class="w-24 h-24 mb-6 bg-bg-card rounded-2xl flex items-center justify-center shadow-card"
        >
          <svg
            class="w-12 h-12 text-text-tertiary"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h2 class="text-2xl font-semibold text-text-main mb-2">
          Entry Not Found
        </h2>
        <p class="text-body text-text-secondary mb-6 text-center">
          This entry may have been deleted or does not exist
        </p>
        <button
          @click="goBack"
          class="finance-button-primary flex items-center gap-2"
        >
          <svg
            class="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Home
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { entriesApi, getImageUrl } from "@/api/entries";
import MoodTag from "@/components/MoodTag.vue";

const router = useRouter();
const route = useRoute();

const entry = ref(null);
const loading = ref(true);

onMounted(async () => {
  await loadEntry();
});

const loadEntry = async () => {
  try {
    loading.value = true;
    const id = route.params.id;
    entry.value = await entriesApi.getById(id);
  } catch (error) {
    console.error("Failed to load entry:", error);
  } finally {
    loading.value = false;
  }
};

const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatTime = (isoString) => {
  const date = new Date(isoString);
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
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

const openImage = (image) => {
  window.open(getImageUrl(image), "_blank");
};

const deleteEntry = async () => {
  if (!confirm("Are you sure you want to delete this entry?")) {
    return;
  }

  try {
    await entriesApi.delete(entry.value.id);
    router.push("/");
  } catch (error) {
    console.error("Failed to delete entry:", error);
    alert("Delete failed, please try again");
  }
};

const goBack = () => {
  router.push("/");
};
</script>
