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
          <h1 class="text-title font-semibold text-text-main font-opensans">
            ENTRY DETAIL
          </h1>
          <div class="relative w-10">
            <button @click="deleteEntry" class="button">
              <svg viewBox="0 0 448 512" class="svgIcon">
                <path
                  d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"
                ></path>
              </svg>
            </button>
          </div>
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
    router.push("/records");
  } catch (error) {
    console.error("Failed to delete entry:", error);
    alert("Delete failed, please try again");
  }
};

const goBack = () => {
  router.push("/");
};
</script>

<style>
.button {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: rgb(20, 20, 20);
  border: none;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0px 0px 13px rgba(0, 0, 0, 0.164);
  cursor: pointer;
  transition-duration: 0.3s;
  overflow: hidden;
  position: absolute;
  right: 24px;
  top: 50%;
  transform: translateY(-50%);
}

.svgIcon {
  width: 10px;
  transition-duration: 0.3s;
}

.svgIcon path {
  fill: white;
}

.button:hover {
  width: 112px;
  border-radius: 40px;
  transition-duration: 0.3s;
  background-color: rgb(255, 69, 69);
  align-items: center;
}

.button:hover .svgIcon {
  width: 40px;
  transition-duration: 0.3s;
  transform: translateY(60%);
}

.button::before {
  position: absolute;
  top: -16px;
  content: "Delete";
  color: white;
  transition-duration: 0.3s;
  font-size: 1px;
}

.button:hover::before {
  font-size: 10px;
  opacity: 1;
  transform: translateY(24px);
  transition-duration: 0.3s;
}
</style>
